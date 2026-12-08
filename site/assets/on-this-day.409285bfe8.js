(() => {
  'use strict';

  const jolpica = 'https://api.jolpi.ca/ergast/f1/';
  const license = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
  const curated = [
    {
      kind: 'milestone', date: '1950-05-13', season: 1950, round: 1,
      title: 'В Сильверстоуне прошла первая гонка чемпионата мира Формулы-1',
      people: [{ id: 'farina', name: 'Нино Фарина', team: 'alfa', teamName: 'Alfa Romeo' }],
      source: 'https://www.formula1.com/en/latest/article/why-is-it-called-formula-1-and-12-other-questions-about-the-championships.1GHeel6u4jga6hMpX2eFs1'
    },
    {
      kind: 'record', date: '2016-05-15', season: 2016, round: 5,
      title: 'Макс Ферстаппен стал самым молодым победителем Гран-при',
      people: [{ id: 'max_verstappen', name: 'Макс Ферстаппен', team: 'red_bull', teamName: 'Red Bull' }],
      source: 'https://www.formula1.com/en/latest/article/verstappen-stuns-with-maiden-win-in-spain.5fOZ6lEa2nGeQCXgG5VD2x'
    },
    {
      kind: 'record', date: '2020-10-25', season: 2020, round: 12,
      title: 'Льюис Хэмилтон одержал 92-ю победу и превзошёл рекорд Михаэля Шумахера',
      people: [{ id: 'hamilton', name: 'Льюис Хэмилтон', team: 'mercedes', teamName: 'Mercedes' }],
      source: 'https://www.formula1.com/en/latest/article/hamilton-takes-record-breaking-92nd-win-with-dominant-drive-in-portugal.5gTAYvkxPrfqhT8ZYZFRt2'
    },
    {
      kind: 'title', date: '2020-11-15', season: 2020, round: 14,
      title: 'Льюис Хэмилтон завоевал седьмой чемпионский титул',
      people: [{ id: 'hamilton', name: 'Льюис Хэмилтон', team: 'mercedes', teamName: 'Mercedes' }],
      source: 'https://www.formula1.com/en/latest/article/race-highlights-watch-all-the-action-as-hamilton-clinches-7th-title-at-the.6922cZzSwVUj7woOaXaL10'
    },
    {
      kind: 'title', date: '2021-12-12', season: 2021, round: 22,
      title: 'Макс Ферстаппен впервые стал чемпионом мира',
      people: [{ id: 'max_verstappen', name: 'Макс Ферстаппен', team: 'red_bull', teamName: 'Red Bull' }],
      source: 'https://www.formula1.com/en/latest/article/brilliant-verstappen-claims-maiden-title-after-victory-in-abu-dhabi-season.22Arui4l6BKK2PUsJgKqpZ'
    },
    {
      kind: 'title', date: '2025-12-07', season: 2025, round: 24,
      title: 'Ландо Норрис завоевал первый чемпионский титул',
      people: [{ id: 'norris', name: 'Ландо Норрис', team: 'mclaren', teamName: 'McLaren' }],
      source: 'https://www.formula1.com/en/latest/article/norris-secures-maiden-f1-title-in-abu-dhabi-with-podium-finish-behind.EMJtmvRA0uzmzUC4MZgmw'
    }
  ];
  const labels = {
    milestone: 'Гран-при', race: 'Гран-при', debut: 'Дебют',
    birthday: 'День рождения', record: 'Рекорд', title: 'Титул'
  };
  const views = new WeakMap();
  const months = new Map();
  const pending = new Map();
  const two = n => String(n).padStart(2, '0');
  const dateLabel = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', timeZone: 'UTC' });

  function calendarParts() {
    const today = new Date();
    return { day: today.getDate(), month: today.getMonth() + 1, year: today.getFullYear() };
  }

  function archiveValid(value) {
    return value?.version === 1 && Number.isInteger(value.through) &&
      value.days && typeof value.days === 'object' && !Array.isArray(value.days);
  }

  function loadMonth(month, signal) {
    if (months.has(month)) return Promise.resolve(months.get(month));
    const current = pending.get(month);
    if (current?.signal === signal) return current.job;
    const entry = { signal, job: null };
    entry.job = fetchMonth(month, signal).finally(() => {
      if (pending.get(month) === entry) pending.delete(month);
    });
    pending.set(month, entry);
    return entry.job;
  }

  async function fetchMonth(month, signal) {
    const key = `f1:history:month:${month}:1`;
    try {
      const response = await fetch(`${SITE.base}data/on-this-day/${month}.json`, { signal });
      if (!response.ok) throw new Error('History archive unavailable');
      const value = await response.json();
      if (!archiveValid(value)) throw new Error('Invalid history archive');
      months.set(month, value);
      safeStorage.set(key, JSON.stringify(value));
      return value;
    } catch {
      try {
        const value = JSON.parse(safeStorage.get(key));
        return archiveValid(value) ? value : null;
      } catch {
        return null;
      }
    }
  }

  function localEvents(key) {
    const events = [];
    const snapshots = getEmbeddedSnapshot()?.endpoints || {};
    const people = new Map();
    const isDay = value => String(value || '').slice(5, 10) === key;
    for (const [path, data] of Object.entries(snapshots)) {
      if (/^\d{4}\/\d+\/results\.json$/.test(path)) {
        const race = readRaces(data)[0];
        if (!race || !isDay(race.date)) continue;
        const winners = (race.Results || []).filter(r => Number(r.position) === 1 && r.Driver);
        if (!winners.length) continue;
        events.push({
          kind: 'race', date: race.date, season: Number(race.season), round: Number(race.round), race: race.raceName,
          people: winners.map(r => ({
            id: r.Driver.driverId, name: driverName(r.Driver),
            team: r.Constructor?.constructorId, teamName: r.Constructor?.name
          }))
        });
      } else if (/^\d{4}\/driverstandings\.json$/.test(path)) {
        for (const row of readDrivers(data)) {
          const driver = row.Driver;
          if (!driver?.driverId || !isDay(driver.dateOfBirth)) continue;
          people.set(driver.driverId, {
            kind: 'birthday', date: driver.dateOfBirth, season: Number(path.slice(0, 4)),
            people: [{ id: driver.driverId, name: driverName(driver) }]
          });
        }
      }
    }
    return events.concat([...people.values()]);
  }

  function pickEvents(month, day, year, archive) {
    const key = `${two(month)}-${two(day)}`;
    const archived = archive?.days[two(day)];
    const combined = curated.filter(e => e.date.slice(5, 10) === key)
      .concat(Array.isArray(archived) ? archived : [], localEvents(key));
    const seen = new Set();
    return combined.filter(entry => {
      if (!entry || !Object.prototype.hasOwnProperty.call(labels, entry.kind) || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) return false;
      if (entry.date.slice(5, 10) !== key || Number(entry.date.slice(0, 4)) >= year) return false;
      const keyOfEntry = entry.kind === 'birthday' || entry.kind === 'debut'
        ? `${entry.kind}/${entry.people?.[0]?.id}`
        : `${entry.kind}/${entry.season}/${entry.round}`;
      if (seen.has(keyOfEntry)) return false;
      seen.add(keyOfEntry);
      return true;
    }).sort((a, b) => {
      const rank = { title: 0, record: 1, milestone: 2, race: 3, debut: 4, birthday: 5 };
      return rank[a.kind] - rank[b.kind] || Number(b.date.slice(0, 4)) - Number(a.date.slice(0, 4));
    });
  }

  function content(entry) {
    const ids = Array.isArray(entry.people) ? entry.people : [];
    const season = Number(entry.season);
    const round = Number(entry.round);
    const person = ids[0] || {};
    const text = entry.title || (
      entry.kind === 'debut' ? `${person.name} · первый старт · ${ruGP(entry.race)}` :
      entry.kind === 'birthday' ? person.name :
      ruGP(entry.race)
    );
    const link = (href, value) => `<a href="${esc(href)}">${esc(value)}</a>`;
    const persons = ids.map(p => {
      const profile = p.id ? link(`#driver/${encodeURIComponent(p.id)}/${season}`, p.name) : esc(p.name);
      const team = p.team ? link(`#team/${encodeURIComponent(p.team)}/${season}`, p.teamName) : '';
      return team ? `${profile} · ${team}` : profile;
    });
    const details = entry.kind === 'race' ? `Победа · ${persons.join(' / ')}` : persons.join(' / ');
    const source = entry.source || (entry.kind === 'birthday'
      ? jolpica + `drivers/${encodeURIComponent(person.id || '')}.json`
      : jolpica + `${season}/${round}/results.json`);
    const src = /^https:\/\/(?:api\.jolpi\.ca|www\.formula1\.com)\//.test(source)
      ? `<a href="${esc(source)}" target="_blank" rel="noopener noreferrer">${entry.source ? 'Formula 1' : 'Jolpica'}</a>`
      : '';
    return `<li class="f1-history-event">
      <time datetime="${esc(entry.date)}">${esc(entry.date.slice(0, 4))}</time>
      <div><small>${labels[entry.kind]}</small><strong>${esc(text)}</strong>
        <div class="f1-analytics-links">${details}
          ${round ? link(`#race/${season}/${round}`, 'Гран-при') : ''}
          ${round ? `<button class="btn secondary sm" type="button" data-f1-history-season="${season}">Сезон ${season}</button>` : ''}
          ${src}
        </div>
      </div>
    </li>`;
  }

  function onThisDay(container, { full = false, signal = null } = {}) {
    if (!container || signal?.aborted) return;
    const saved = views.get(container);
    if (saved?.signal === signal) {
      saved.update();
      return;
    }
    const today = calendarParts();
    let month = saved?.month || today.month;
    let day = saved?.day || today.day;
    let revision = 0;
    container.innerHTML = `<div class="f1-analytics-heading"><h2>В этот день</h2><span class="subtle" data-f1-history-date></span></div>
      ${full ? `<div class="f1-analytics-controls">
        <label>Месяц <select class="select" data-f1-history-month>${
          Array.from({ length: 12 }, (_, i) =>
            `<option value="${i + 1}">${new Intl.DateTimeFormat('ru-RU', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2000, i, 1)))}</option>`).join('')
        }</select></label>
        <label>День <select class="select" data-f1-history-day></select></label>
        <button class="btn secondary sm" type="button" data-f1-history-today>Сегодня</button>
      </div>` : ''}
      <div data-f1-history-events aria-live="polite"></div>
      ${full ? `<p class="subtle f1-analytics-source">Даты гонок, победы, первые старты и дни рождения по данным <a href="https://github.com/jolpica/jolpica-f1/blob/main/docs/database_dumps.md" target="_blank" rel="noopener noreferrer">Jolpica F1</a> (<a href="${license}" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>). Редакционные события ссылаются на Formula 1.</p>`
        : '<button type="button" class="btn secondary sm" data-f1-history-open>Больше в истории</button>'}`;
    const dateNode = container.querySelector('[data-f1-history-date]');
    const output = container.querySelector('[data-f1-history-events]');
    const monthSelect = container.querySelector('[data-f1-history-month]');
    const daySelect = container.querySelector('[data-f1-history-day]');

    function refreshControls() {
      if (!full) return;
      const days = new Date(Date.UTC(2000, month, 0)).getUTCDate();
      day = Math.min(days, day);
      monthSelect.value = String(month);
      if (daySelect.options.length !== days) {
        daySelect.innerHTML = Array.from({ length: days }, (_, i) => `<option>${i + 1}</option>`).join('');
      }
      daySelect.value = String(day);
    }

    async function update() {
      if (signal?.aborted) return;
      if (!full) ({ month, day } = calendarParts());
      refreshControls();
      const seq = ++revision;
      const year = calendarParts().year;
      dateNode.textContent = dateLabel.format(new Date(Date.UTC(2000, month - 1, day)));
      const render = (archive, loading) => {
        const events = pickEvents(month, day, year, archive);
        const shown = full ? events : events.slice(0, 1);
        output.innerHTML = shown.length ? `<ul class="f1-history-list">${shown.map(content).join('')}</ul>`
          : `<p class="empty">${loading ? 'Загрузка событий…' : archive ? 'На эту дату в архиве нет событий.' : 'Среди сохранённых данных событий на эту дату нет.'}</p>`;
      };
      const key = two(month);
      const cached = months.get(key);
      render(cached, Boolean(SITE && !cached));
      if (!SITE || cached) return;
      const archive = await loadMonth(key, signal);
      if (seq === revision && !signal?.aborted && container.isConnected) render(archive, false);
    }

    views.set(container, { signal, update, get month() { return month; }, get day() { return day; } });
    container.onchange = event => {
      if (!full) return;
      if (event.target === monthSelect) month = Number(monthSelect.value);
      else if (event.target === daySelect) day = Number(daySelect.value);
      else return;
      update();
    };
    container.onclick = event => {
      if (event.target.closest('[data-f1-history-today]')) {
        ({ month, day } = calendarParts());
        update();
      } else if (event.target.closest('[data-f1-history-open]')) {
        switchTab('history');
      } else {
        const seasonButton = event.target.closest('[data-f1-history-season]');
        const picker = document.getElementById('historySeason');
        if (!seasonButton || !picker) return;
        picker.value = seasonButton.dataset.f1HistorySeason;
        if (state.tab === 'history') {
          loadHistory();
          document.getElementById('historyTable')?.scrollIntoView({ block: 'start' });
        } else {
          switchTab('history').then(() => document.getElementById('historyTable')?.scrollIntoView({ block: 'start' }));
        }
      }
    };
    if (!full) {
      let midnight;
      const schedule = () => {
        clearTimeout(midnight);
        if (signal?.aborted || document.hidden || !container.isConnected) return;
        const now = new Date();
        const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
        midnight = setTimeout(() => {
          update();
          schedule();
        }, next.getTime() - now.getTime() + 100);
      };
      const visible = () => {
        const now = calendarParts();
        if (!document.hidden && (now.month !== month || now.day !== day)) update();
        schedule();
      };
      document.addEventListener('visibilitychange', visible);
      signal?.addEventListener('abort', () => {
        clearTimeout(midnight);
        document.removeEventListener('visibilitychange', visible);
      }, { once: true });
      schedule();
    }
    update();
  }

  Object.assign(window.F1Analytics || (window.F1Analytics = {}), { onThisDay });
})();
