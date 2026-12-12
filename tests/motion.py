"""python3 tests/motion.py [directory-for-screenshots] (Playwright Chromium and WebKit).

Recorded Jolpica 2026/23 results and OpenF1 session 11436, including car 3,
lap 36. Only fields used by the app retained for location and car_data.
Responses are replayed in the browser. No external requests or production caches.
"""
import json
import sys
from datetime import datetime
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / 'tests/fixtures/abu-dhabi-2026.json').read_text())
SHOTS = Path(sys.argv[1]) if len(sys.argv) > 1 else None
TIME = datetime.fromisoformat('2026-12-08T10:00:00+00:00')
CARD = '.race-card[data-race="23"]'
PODIUM = ['Verstappen', 'Piastri', 'Antonelli']


class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        return super().translate_path(urlsplit(path).path.removeprefix('/f1-timeline'))

    def log_message(self, fmt, *args):
        pass


def replay(route, base, mode, seen):
    url = urlsplit(route.request.url)
    if route.request.url.startswith(base):
        return route.continue_()
    headers = {'Access-Control-Allow-Origin': '*'}
    query = parse_qs(url.query)
    key = url.path.removeprefix('/v1/')
    if url.hostname == 'api.jolpi.ca' and url.path == '/ergast/f1/2026/23/results.json':
        seen.append('results')
        if mode == 'primary':
            return route.fulfill(json=DATA['results'], headers=headers)
        return route.fulfill(status=530, body='Upstream unavailable', headers=headers)
    if url.hostname == 'api.openf1.org' and key in DATA:
        if key == 'sessions' or query.get('session_key') == ['11436']:
            seen.append(key)
            if mode == 'down':
                return route.fulfill(status=503, json={}, headers=headers)
            if key in ('car_data', 'location', 'laps'):
                assert query.get('driver_number') == ['3']
                if key == 'laps':
                    assert query.get('lap_number') == ['36']
            return route.fulfill(json=DATA[key], headers=headers)
    return route.fulfill(status=404, json={}, headers=headers)


def check(browser, base, mobile, mode, reduce=False):
    width, height = (390, 844) if mobile else (1360, 820)
    label = f"{browser.browser_type.name}-{width}-{mode}" + ('-reduced' if reduce else '')
    context = browser.new_context(viewport=dict(width=width, height=height),
                                  is_mobile=mobile, has_touch=mobile, service_workers='block',
                                  timezone_id='Europe/Moscow',
                                  reduced_motion='reduce' if reduce else 'no-preference')
    seen, errors = [], []
    context.route('**/*', lambda route: replay(route, base, mode, seen))
    page = context.new_page()
    page.set_default_timeout(12000)
    page.clock.install(time=TIME)
    page.on('pageerror', lambda error: errors.append(str(error)))
    if mode == 'spoiler':
        page.add_init_script("localStorage.setItem('f1tl:spoilerFree','1')")
    loc = page.locator

    def shot(name):
        if SHOTS:
            page.wait_for_timeout(350)
            page.screenshot(path=SHOTS / f'{label}-{name}.png')

    def animation(selector):
        return loc(selector).evaluate("el => getComputedStyle(el).animationName")

    try:
        page.goto(base, wait_until='domcontentloaded')
        if mode == 'down':
            loc('#lastPodium').filter(has_text='Данных о подиуме пока нет').wait_for()
            loc('#lastRace [data-race]').click()
            loc('#btnRetryRaceModal').wait_for()
            assert not loc('#modal .pod, #raceClassificationEdition').count()
            return
        loc('#lastPodium .pod-3').wait_for(state='attached')
        if mode == 'spoiler':
            assert not loc('#lastPodium').is_visible()
            assert not loc('#lastRaceEdition').is_visible()
            shot('masked')
            loc('.spoiler-gate [data-watch]').click()
        loc('#lastRaceEdition').wait_for()
        assert 'results' in seen
        label_text = loc('#lastRaceEdition').inner_text()
        assert ('Jolpica' if mode == 'primary' else 'OpenF1') in label_text
        assert '13:00' in label_text, label_text
        assert [loc(f'#lastPodium .pod-{i} .pod-name').inner_text() for i in range(1, 4)] == PODIUM
        if mode != 'primary':
            loc('#lastRace [data-race]').click()
            rows = loc('#modal table[aria-label="Результаты гонки OpenF1"] tbody tr')
            rows.first.wait_for()
            edition = loc('#raceClassificationEdition').inner_text()
            assert 'OpenF1' in edition and '13:00' in edition
            assert rows.count() == 22
            names = {r['driver_number']: r['last_name'] for r in DATA['drivers']}
            for text, r in zip(rows.all_inner_texts(), DATA['session_result']):
                assert names[r['driver_number']] in text, text
                assert ('DNF' in text) == r['dnf']
            assert [loc(f'#modal .pod-{i} .pod-name').inner_text() for i in range(1, 4)] == PODIUM
            shot('openf1')
            return

        nav = '#bottomNav' if mobile else '#nav'
        calendar = loc(nav + ' [data-tab=calendar]')
        calendar.click()
        loc('#calendar.active .race-card').first.wait_for()
        assert urlsplit(page.url).path.endswith('/calendar/')
        assert calendar.get_attribute('aria-current') == 'page'
        page.go_back()
        loc('#home.active').wait_for()
        page.go_forward()
        loc('#calendar.active').wait_for()
        # Multiple navigations in the same frame and a manual scroll during entry.
        duration = page.evaluate("""() => {
          for (const id of ['drivers','home','calendar']) void switchTab(id);
          const duration = Motion.entry?.effect.getTiming().duration || 0;
          scrollTo({top:120, behavior:'instant'});
          return duration;
        }""")
        assert duration == (0 if reduce else 180), duration
        page.wait_for_timeout(350)
        assert page.evaluate('scrollY') == 120
        assert loc('.panel.active').count() == 1
        assert loc('#calendar').is_visible()
        duration = page.evaluate("""() => {
          for (const id of ['SPRINT','ALL','NIGHT']) document.querySelector('[data-cal-filter='+id+']').click();
          return Motion.entry?.effect.getTiming().duration || 0;
        }""")
        assert duration == (0 if reduce else 145)
        assert loc('[data-cal-filter=NIGHT]').get_attribute('aria-pressed') == 'true'
        assert not loc('.race-card:visible:not([data-night="1"])').count()
        card = loc(CARD)
        page.evaluate("() => Motion.entry?.finished")
        card.scroll_into_view_if_needed()
        assert card.is_visible()
        if not mobile:
            card.hover()
            page.wait_for_timeout(260)
            svg = card.locator('.cal-track-svg')
            assert (svg.evaluate("e=>getComputedStyle(e).transform") == 'none') == reduce
            assert svg.evaluate("""e => {
              const data = TRACK_OUTLINES.yas_marina;
              const paths = [...e.querySelectorAll('.cal-sector')];
              return paths.length === 3 && paths.every(p=>p.getAttribute('d') === data.path)
                && paths.map(p=>-Number(p.getAttribute('stroke-dashoffset'))).join() === [0,...data.sectors].join();
            }""")
            shot('sectors')
            page.mouse.move(0, 0)
            page.keyboard.press('Tab')
            card.focus()
            page.wait_for_timeout(250)
            assert card.locator('.cal-sector-key').evaluate('e=>getComputedStyle(e).opacity') == '1'
            page.keyboard.press('Enter')
            loc('#modalClose:focus').wait_for()
        else:
            assert not card.locator('.cal-track-svg').is_visible()
            shot('filter')
            card.tap()
        loc('#raceTabs').wait_for()
        assert page.url.endswith('#race/2026/23')
        deep = page.url
        assert animation('#modalBox') == ('none' if reduce else 'sheetUp' if mobile else 'modalBoxPopIn')
        assert 'session_result' not in seen
        shot('race')
        loc('#raceTabs [data-pane=telemetry]').click()
        loc('#raceTelemetryBoxSpeed').wait_for()
        assert animation('#raceTelemetryBox .telemetry-layout') == ('none' if reduce else 'paneIn')
        assert loc('#raceTelemetryBoxSpeed').evaluate("""el => {
            const chart = Chart.getChart(el);
            return chart.options.animation === false && chart.data.datasets[0].data;
        }""") == [r['speed'] for r in DATA['car_data']]
        assert 'location' in seen and 'круг 36' in loc('#raceTelemetryBox').inner_text()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        shot('telemetry')
        # Browser history must reuse the overlay step on Forward.
        length = page.evaluate('history.length')
        for _ in range(2):
            page.go_back()
            loc('#modal.open').wait_for(state='hidden')
            assert page.url == base + 'calendar/', page.url
            page.go_forward()
            loc('#raceTabs').wait_for()
            assert page.url == deep and page.evaluate('history.length') == length
        page.keyboard.press('Escape')
        loc('#modal.open').wait_for(state='hidden')
        page.wait_for_url(base + 'calendar/')
        if not mobile:
            assert loc(CARD + ':focus').count() == 1
        page.go_back()
        loc('#home.active').wait_for()
        assert page.url == base, page.url
        page.goto('about:blank')
        page.goto(deep)
        loc('#raceTabs').wait_for()
        assert 'Абу-Даби' in loc('#modalTitle').inner_text()
        page.go_back()
        loc('#modal.open').wait_for(state='hidden')
        page.go_forward()
        loc('#raceTabs').wait_for()
        page.go_back()
        loc('#modal.open').wait_for(state='hidden')
        assert page.url == base + 'calendar/'
        page.go_back()
        assert page.url == 'about:blank', page.url
    finally:
        context.close()
        assert not errors, errors
    assert 'session_result' not in seen


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=str(ROOT / 'site'))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        base = f'http://127.0.0.1:{server.server_port}/f1-timeline/'
        with sync_playwright() as pw:
            for engine, mobile in ((pw.chromium, False), (pw.webkit, True)):
                browser = engine.launch()
                for case in ('primary', 'fallback', 'down', 'spoiler', 'reduced'):
                    check(browser, base, mobile, 'primary' if case == 'reduced' else case, case == 'reduced')
                    print(engine.name, case, 'OK', flush=True)
                browser.close()
        server.shutdown()
