const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');
const { chromium, webkit } = require(process.env.PW_MODULE || 'playwright');
const [root, engine, viewport, command = 'smoke'] = process.argv.slice(2);
if (!root || !['chromium', 'webkit'].includes(engine) || !['desktop', 'mobile'].includes(viewport)) {
  throw new Error(
    'Usage: node performance.cjs <site-directory> <chromium|webkit> <desktop|mobile> [load|bench|visual|target|direct|offline|smoke|soak]',
  );
}
const localOnly = engine === 'chromium' && Boolean(process.env.LOCAL_ONLY);
const useServiceWorker = command === 'offline' || Boolean(process.env.SW);
const mobile = viewport === 'mobile';
const dimensions = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
const ms = Number(process.env.SOAK_MS || 900000);
const prefix = '/f1-timeline/';
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};
const fileCache = new Map();
const requests = new Map();
let originDisconnected = false;
const server = http.createServer((req, res) => {
  if (originDisconnected) {
    req.socket.destroy();
    return;
  }
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (!pathname.startsWith(prefix)) {
    res.writeHead(404);
    res.end();
    return;
  }
  const relative = pathname.slice(prefix.length);
  requests.set(relative, (requests.get(relative) || 0) + 1);
  const file = path.join(root, relative.endsWith('/') || !relative ? relative + 'index.html' : relative);
  const ext = path.extname(file);
  if (!fileCache.has(file)) {
    try {
      const bytes = fs.readFileSync(file);
      const gzip = ['.html', '.css', '.js', '.json'].includes(ext);
      fileCache.set(file, { bytes: gzip ? zlib.gzipSync(bytes) : bytes, gzip });
    } catch {
      res.writeHead(404);
      res.end();
      return;
    }
  }
  const { bytes, gzip } = fileCache.get(file);
  res.writeHead(200, {
    'Content-Type': types[ext] || 'application/octet-stream',
    'Content-Length': bytes.length,
    'Cache-Control': 'max-age=600',
    ...(gzip ? { 'Content-Encoding': 'gzip' } : {}),
  });
  res.end(bytes);
});

const log = (label, data) => console.log(JSON.stringify({ label, engine, viewport, ...data }));
const round = (n) => Number(n.toFixed(2));
const wait = (t) => new Promise((resolve) => setTimeout(resolve, t));
async function main() {
  await new Promise((resolve) => server.listen(Number(process.env.PORT || 0), '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const chromiumPath = process.env.CHROMIUM_PATH;
  const browser = await (engine === 'webkit' ? webkit : chromium).launch(
    engine === 'webkit'
      ? {}
      : {
          executablePath: chromiumPath,
          args: [
            '--disable-dev-shm-usage',
            ...(localOnly
              ? ['--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']
              : []),
          ],
        },
  );
  const errors = [];
  let context;
  try {
    context = await browser.newContext({
      viewport: dimensions,
      isMobile: mobile,
      hasTouch: mobile,
      deviceScaleFactor: mobile ? 2 : 1,
      serviceWorkers: useServiceWorker ? 'allow' : 'block',
      timezoneId: 'UTC',
      acceptDownloads: true,
    });
    // Match production animation and live code paths while making network input deterministic.
    await context.addInitScript((fixedDate) => {
      if (fixedDate) {
        const NativeDate = Date;
        const offset = NativeDate.parse(fixedDate) - NativeDate.now();
        const now = () => NativeDate.now() + offset;
        window.Date = new Proxy(NativeDate, {
          construct: (target, args, receiver) =>
            Reflect.construct(target, args.length ? args : [now()], receiver),
          apply: () => new NativeDate(now()).toString(),
          get: (target, key) => (key === 'now' ? now : Reflect.get(target, key)),
        });
      }
      Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false, configurable: true });
      const Native = window.IntersectionObserver;
      window.__observers = [];
      window.IntersectionObserver = class extends Native {
        constructor(...args) {
          super(...args);
          this.targets = new Set();
          window.__observers.push(this);
        }
        observe(target) {
          super.observe(target);
          this.targets.add(new WeakRef(target));
        }
        unobserve(target) {
          super.unobserve(target);
          for (const ref of this.targets)
            if (!ref.deref() || ref.deref() === target) this.targets.delete(ref);
        }
        disconnect() {
          super.disconnect();
          this.targets.clear();
        }
      };
      window.__lcp = 0;
      if (window.PerformanceObserver?.supportedEntryTypes?.includes('largest-contentful-paint'))
        new PerformanceObserver((list) => {
          window.__lcp = list.getEntries().at(-1).startTime;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
    }, process.env.FIX_DATE || null);
    if (!localOnly)
      await context.route(/^https?:\/\/(?!127\.0\.0\.1:)/, (route) =>
        route.fulfill({ status: 404, headers: { 'access-control-allow-origin': '*' }, body: '{}' }),
      );
    const page = await context.newPage();
    const until = async (fn, arg) => {
      const result = await page.waitForFunction(fn, arg, { timeout: 30000 });
      await result.dispose();
    };
    page.on('pageerror', (e) => {
      const msg = String(e);
      if (!errors.includes(msg)) errors.push(msg);
    });
    const cdp = engine === 'webkit' ? null : await context.newCDPSession(page);
    if (cdp) await cdp.send('Performance.enable');
    const system = engine === 'chromium' && command === 'bench' ? await browser.newBrowserCDPSession() : null;
    if (system) {
      const { gpu } = await system.send('SystemInfo.getInfo');
      log('gpu-backend', { devices: gpu.devices, rendering: gpu.featureStatus?.gpu_compositing });
    }
    const direct = command === 'direct' ? process.env.ROUTE || 'compare/' : '';
    const address =
      direct === 'file'
        ? pathToFileURL(path.resolve(root, 'f1_timeline.html')).href
        : origin + prefix + direct;
    await page.goto(address, { waitUntil: 'load' });
    await until(() => document.body.dataset.booted);
    const cold = async () =>
      page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const assets = performance
          .getEntriesByType('resource')
          .filter((r) => r.name.startsWith(location.origin));
        const js = assets.filter((r) => /\.js$/.test(r.name));
        return {
          dcl: Math.round(nav.domContentLoadedEventEnd),
          load: Math.round(nav.loadEventEnd),
          fcp: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime) || null,
          lcp: Math.round(window.__lcp) || null,
          localRequests: assets.length + 1,
          localJsBytes: js.reduce((n, r) => n + r.encodedBodySize, 0),
          scripts: js.map((r) => [r.name.split('/').pop(), r.encodedBodySize]),
        };
      });
    if (command === 'direct') {
      if (direct.startsWith('compare/')) {
        await until(() => !!window.Chart?.getChart('compareChart'));
      } else if (direct.startsWith('history/')) {
        await until(() => !!window.Chart?.getChart('historyChart'));
      } else if (/^(drivers|teams)\/[^/]+\/$/.test(direct)) {
        await until(() =>
          document.querySelector(
            '#modal.open #modalBody .dp, #modal.open #modalBody .cp, #modal.open #modalBody .modal-tab',
          ),
        );
      } else if (direct === 'f1_timeline.html' || direct === 'file') {
        await until(() => document.querySelector('#raceWeekendContainer .session-row'));
        await page.evaluate(() => switchTab('compare'));
        await until(() => !!window.Chart?.getChart('compareChart'));
      } else {
        await until(() => !!document.querySelector('.panel.active'));
      }
      log('direct', {
        url: page.url(),
        readyMs: Math.round(await page.evaluate(() => performance.now())),
        ...(await cold()),
        errors,
      });
      assert.deepEqual(errors, []);
      return;
    }
    await until(() => document.querySelector('#raceWeekendContainer .session-row'));
    await wait(Number(process.env.STARTUP_WAIT || 6500));
    log('cold', await cold());
    if (useServiceWorker) {
      await until(() => navigator.serviceWorker.controller);
      const cached = await page.evaluate(async () => {
        const names = await caches.keys();
        const shell = await caches.open(names.find((x) => x.startsWith('f1-shell-')));
        return (await shell.keys()).map((x) => x.url.split('/').pop());
      });
      log('offline-cache', { cached, serverRequests: Object.fromEntries(requests) });
    }
    const verifyOffline = async () => {
      // A transport failure also exercises the service worker when WebKit's offline emulation disables navigation.
      if (process.env.OFFLINE_ORIGIN) {
        originDisconnected = true;
        server.closeAllConnections();
      } else {
        await context.setOffline(true);
      }
      await page.reload({ waitUntil: 'load' });
      await until(() => document.querySelector('#raceWeekendContainer .session-row'));
      await page.evaluate(() => switchTab('compare'));
      await until(() => window.Chart?.getChart('compareChart'));
      log('offline-pass', {});
    };
    if (command === 'load') return;
    if (command === 'offline') {
      await verifyOffline();
      assert.deepEqual(errors, []);
      return;
    }
    if (command === 'target') {
      const result = await page.evaluate(async () => {
        await LazyMod.load();
        await ChartLib.load();
        let driverRenders = 0;
        const render = renderDrivers;
        renderDrivers = (...args) => {
          driverRenders++;
          return render(...args);
        };
        await switchTab('drivers');
        renderDrivers = render;
        const retainedTargets = [];
        const filter = document.querySelector('#driverSearch');
        for (let i = 0; i < 30; i++) {
          filter.value = i % 2 ? '' : 'verstappen';
          filter.dispatchEvent(new Event('input'));
          retainedTargets.push(...document.querySelectorAll('#driverGrid [data-wiki]:not([data-loaded])'));
        }
        const observed = new Set(__observers.flatMap((o) => [...o.targets]).map((ref) => ref.deref()));
        const removedStillObserved = retainedTargets.filter((e) => !e.isConnected && observed.has(e)).length;
        for (let i = 0; i < 12; i++) {
          openModal('Тест Chart.js', '<canvas id="auditModalChart"></canvas>');
          new Chart(document.getElementById('auditModalChart'), {
            type: 'line',
            data: { labels: ['F1'], datasets: [{ data: [i] }] },
            options: { animation: false },
          });
        }
        closeModal();
        const detachedCharts = Object.values(Chart.instances).filter(
          (c) => c.canvas && !c.canvas.isConnected,
        ).length;
        openModal('Тест фотографий чемпиона', '<div class="hall-bg dp-hall"></div>');
        const photoLayer = document.querySelector('#modalBody .dp-hall');
        const champion = ChampionHall.current();
        await ChampionHall.paintBg(photoLayer, champion, '#e10600');
        const photo = photoLayer.querySelector('img');
        photo.srcset = photo.dataset.srcset;
        closeModal();
        const responsivePhotoAfterClose = photo.hasAttribute('srcset');
        const photoTimerAfterClose = Boolean(photoLayer._t);
        const tick = document.getElementById('cdSecs');
        const changes = [];
        const observer = new MutationObserver((list) => changes.push(...list));
        observer.observe(tick, { childList: true });
        await new Promise((resolve) => setTimeout(resolve, 3300));
        observer.disconnect();
        const hiddenCountdownWrites = changes.length;
        await switchTab('home');
        await new Promise((resolve) => setTimeout(resolve, 450));
        const box = document.getElementById('nextTrack');
        const hud = document.getElementById('heroLapHud');
        const canon = Object.keys(TRACK_OUTLINES).find((x) => GhostLap.data(x));
        box.innerHTML = heroTrackSvg(canon);
        GhostLap.mount(hud, box, canon);
        const path = box.querySelector('path.t-base, path.track-base-path');
        const native = path.getPointAtLength.bind(path);
        let svgCalls = 0;
        path.getPointAtLength = (...args) => {
          svgCalls++;
          return native(...args);
        };
        hud.querySelector('button').click();
        await new Promise((resolve) => {
          const deadline = performance.now() + 3000;
          const frame = () => {
            if (svgCalls || performance.now() >= deadline) resolve();
            else requestAnimationFrame(frame);
          };
          requestAnimationFrame(frame);
        });
        const visibleSvgCalls = svgCalls;
        const leavingHome = switchTab('drivers');
        await new Promise((resolve) => setTimeout(resolve, 500));
        const before = svgCalls;
        await new Promise((resolve) => setTimeout(resolve, 1500));
        const hiddenSvgCalls = svgCalls - before;
        await leavingHome;
        return {
          driverRenders,
          removedStillObserved,
          detachedCharts,
          responsivePhotoAfterClose,
          photoTimerAfterClose,
          hiddenCountdownWrites,
          visibleSvgCalls,
          hiddenSvgCalls,
        };
      });
      log('target', { ...result, errors });
      if (process.env.EXPECT_OPTIMIZED) {
        assert.equal(result.driverRenders, 1);
        assert.equal(result.removedStillObserved, 0);
        assert.equal(result.detachedCharts, 0);
        assert.equal(result.responsivePhotoAfterClose, false);
        assert.equal(result.photoTimerAfterClose, false);
        assert.equal(result.hiddenCountdownWrites, 0);
        assert.ok(result.visibleSvgCalls > 0);
        assert.equal(result.hiddenSvgCalls, 0);
      }
      assert.deepEqual(errors, []);
      return;
    }
    const go = async (tab) => {
      await page.evaluate((t) => window.switchTab(t), tab);
      await until((t) => document.querySelector('.panel.active')?.id === t, tab);
    };
    const watch = async (label, tab = 'drivers') => {
      const getGpuTimes = async () => {
        if (!system) return null;
        const { processInfo } = await system.send('SystemInfo.getProcessInfo');
        return processInfo.filter((p) => p.type === 'GPU').reduce((n, p) => n + p.cpuTime, 0);
      };
      const gpuBefore = await getGpuTimes();
      const prev = cdp
        ? Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]))
        : {};
      const frame = await page.evaluate(
        async ({ tab, duration }) => {
          const h = Math.max(0, document.scrollingElement.scrollHeight - innerHeight);
          const times = [];
          const t0 = performance.now();
          await new Promise((resolve) => {
            const step = (t) => {
              if (times.length || t >= t0) times.push(t);
              const elapsed = t - t0;
              if (tab === 'drivers') scrollTo(0, h * (0.5 - 0.5 * Math.cos(elapsed / 220)));
              if (elapsed < duration) requestAnimationFrame(step);
              else resolve();
            };
            requestAnimationFrame(step);
          });
          scrollTo(0, 0);
          const delta = times
            .slice(1)
            .map((t, i) => t - times[i])
            .sort((a, b) => a - b);
          return {
            fps: ((times.length - 1) * 1000) / (times.at(-1) - times[0]),
            p95: delta[Math.floor(delta.length * 0.95)],
            over25: delta.filter((x) => x > 25).length,
          };
        },
        { tab, duration: 4000 },
      );
      const next = cdp
        ? Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((x) => [x.name, x.value]))
        : {};
      const gpuAfter = await getGpuTimes();
      log(label, {
        gpuProcessCpuMs: system ? round((gpuAfter - gpuBefore) * 1000) : null,
        fps: round(frame.fps),
        p95ms: round(frame.p95),
        framesOver25ms: frame.over25,
        taskMs: cdp ? round(1000 * (next.TaskDuration - prev.TaskDuration)) : null,
        layoutCount: cdp ? next.LayoutCount - prev.LayoutCount : null,
      });
    };
    const mem = async (label) => {
      if (cdp) await cdp.send('HeapProfiler.collectGarbage');
      const heap = cdp ? await cdp.send('Runtime.getHeapUsage') : {};
      const dom = cdp ? await cdp.send('Memory.getDOMCounters') : {};
      const state = await page.evaluate(() => ({
        detachedObserved: window.__observers
          .flatMap((o) => [...o.targets])
          .filter((ref) => {
            const e = ref.deref();
            return e && !e.isConnected;
          }).length,
        connectedObserved: new Set(
          window.__observers
            .flatMap((o) => [...o.targets])
            .map((ref) => ref.deref())
            .filter((e) => e?.isConnected),
        ).size,
        domNodes: document.querySelectorAll('*').length,
        chartInstances: Object.keys(window.Chart?.instances || {}).length,
        modal: document.querySelector('#modalBody')?.childElementCount,
      }));
      log(label, {
        heapMiB: heap.usedSize ? round(heap.usedSize / 1048576) : null,
        documents: dom.documents,
        nodes: dom.nodes,
        listeners: dom.jsEventListeners,
        ...state,
        errors,
      });
    };
    await go('drivers');
    if (command === 'bench' || command === 'quick') {
      await go('home');
      for (let i = 0; i < 3; i++) await watch('home-idle', 'home');
      await go('drivers');
      await wait(1000);
      for (let i = 0; i < 3; i++) await watch('drivers-scroll');
    }
    if (process.env.CAPTURE) {
      for (const tab of ['home', 'drivers', 'calendar', 'standings', 'compare']) {
        await go(tab);
        await wait(2600);
        await page.screenshot({
          path: process.env.CAPTURE + '-' + tab + '.png',
          animations: 'disabled',
          style:
            '.start-lights,.countdown,.toast,#nextTrack .t-ghost,#heroLapHud .lap-time {visibility:hidden!important}',
        });
        const overflow = await page.evaluate(() =>
          Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
        );
        log('capture', { tab, overflow });
        assert.equal(overflow, 0);
      }
    }
    if (command === 'bench' || command === 'visual') return;
    const driverFilter = ['verstappen', '', 'hamilton', '', 'norris', ''];
    const exercise = async () => {
      await go('drivers');
      await page.locator('#driverGrid .driver-card').first().waitFor();
      for (const value of driverFilter) await page.locator('#driverSearch').fill(value);
      const key = mobile ? 'tap' : 'click';
      await page.locator('#driverGrid .driver-card h3').first()[key]();
      await page.locator('#modal.open .dp').waitFor();
      await page.locator('#modalClose')[key]();
      await go('calendar');
      await page.locator('#calendarPastToggle')[key]();
      const lastRace = page.locator('#calendarList .race-card.done:visible').first();
      await lastRace.locator('h3').first()[key]();
      await page.locator('#modal.open .modal-tab').first().waitFor();
      await page.locator('#modalClose')[key]();
      await page.locator('#calendarPastToggle')[key]();
      await go('standings');
      await go('home');
      if (command === 'soak')
        await page.evaluate(() => {
          for (const y of [500, 1800, 2200, 800, 0]) scrollTo({ top: y, behavior: 'instant' });
        });
    };
    await exercise();
    await wait(2800);
    await mem('warm');
    const start = Date.now();
    let cycles = 0;
    do {
      await exercise();
      cycles++;
      if (command === 'soak' && Date.now() - start < ms) await wait(15000);
      if (cycles % 5 === 0) await mem('cycle-' + cycles);
    } while (command === 'soak' ? Date.now() - start < ms : cycles < (command === 'smoke' ? 1 : 8));
    await mem('active-end');
    await wait(command === 'soak' ? 60000 : 4500);
    await mem('after-idle');
    log('done', {
      cycles,
      activeSeconds: round((Date.now() - start - (command === 'soak' ? 60000 : 4500)) / 1000),
      errors,
    });
    if (useServiceWorker) await verifyOffline();
    assert.deepEqual(errors, []);
  } catch (error) {
    log('errors', { errors });
    throw error;
  } finally {
    await browser.close();
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => server.close());
