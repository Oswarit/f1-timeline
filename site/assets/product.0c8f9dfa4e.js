(() => {
  'use strict';

  const PREDICTIONS_KEY = 'f1tl:predictions:v1';
  const NEWS_KEY = 'f1tl:news:v2';
  const MINUTE = 60_000;
  const DAY = 24 * 60 * MINUTE;
  const fields = [
    { key: 'pole', label: 'Поул', session: 'Qualifying', points: 2 },
    { key: 'sprint', label: 'Победитель спринта', session: 'Sprint', points: 2 },
    { key: 'first', label: 'Победитель гонки · P1', session: 'Race', points: 3 },
    { key: 'second', label: 'Подиум · P2', session: 'Race', points: 1 },
    { key: 'third', label: 'Подиум · P3', session: 'Race', points: 1 }
  ];
  const endpoints = {
    Qualifying: ['qualifying', 'QualifyingResults', 1],
    Sprint: ['sprint', 'SprintResults', 1],
    Race: ['results', 'Results', 3]
  };

  function node(tag, name, content) {
    const element = document.createElement(tag);
    if (name) element.className = name;
    if (content !== undefined) element.textContent = content;
    return element;
  }

  function textDate(timestamp) {
    return new Date(timestamp).toLocaleString('ru-RU', { dateStyle: 'medium', timeStyle: 'short' });
  }

  function readLocal(key) {
    try { return JSON.parse(safeStorage.get(key) || 'null'); }
    catch { return null; }
  }

  function raceKey(race) {
    return [race.season, race.Circuit?.circuitId || race.round, race.raceName].join(':');
  }

  function sameRace(record, race) {
    if (record.key === raceKey(race)) return true;
    return Number(record.season) === Number(race.season) && record.circuit &&
      record.circuit === race.Circuit?.circuitId && Number(record.round) === Number(race.round);
  }

  function phaseOf(data) {
    const status = String(data?.status || '').toLowerCase();
    if (data?.cancelled === true || data?.canceled === true || /cancel(?:l?ed)|отмен/.test(status)) return 'cancelled';
    if (data?.postponed === true || /postponed|перенес/.test(status)) return 'postponed';
    return '';
  }

  function schedule(race) {
    const sessions = Object.fromEntries(weekendSessions([race]).map(entry => [entry.key, entry]));
    const relevant = race.Sprint ? ['Qualifying', 'Race', 'Sprint'] : ['Qualifying', 'Race'];
    return Object.fromEntries(relevant.map(key => [
      key, {
        start: sessions[key]?.start ?? null,
        phase: phaseOf(race) || phaseOf(key === 'Race' ? race : race[key])
      }
    ]));
  }

  function canEdit(session, result, now = Date.now()) {
    return !result && Boolean(session?.start) && !session.phase && now < session.start;
  }

  function storedRecord(record, race, sessions) {
    return {
      ...record,
      key: record?.key || raceKey(race),
      season: Number(race.season),
      round: Number(race.round),
      name: race.raceName,
      circuit: race.Circuit?.circuitId || '',
      sessions,
      choices: record?.choices || {},
      names: record?.names || {},
      results: record?.results || {}
    };
  }

  function classification(payload, record, session) {
    const [, property, required] = endpoints[session];
    const race = readRaces(payload).find(candidate =>
      Number(candidate.season) === record.season && Number(candidate.round) === record.round &&
      (!record.circuit || candidate.Circuit?.circuitId === record.circuit));
    const rows = race?.[property];
    if (!Array.isArray(rows) || rows.length < required) return null;
    const total = Number(payload?.MRData?.total);
    if (total && total !== rows.length) return null;
    const ids = [];
    for (let position = 1; position <= required; position++) {
      const row = rows.find(row => Number(row.position) === position);
      if (!row?.Driver?.driverId || /disqualified|not classified|did not start/i.test(row.status || '') ||
          row.positionText && Number(row.positionText) !== position) return null;
      ids.push(row.Driver.driverId);
    }
    return new Set(ids).size === required ? ids : null;
  }

  function completedScore(record) {
    return fields.reduce((score, field) => {
      const choices = record.choices;
      const decision = record.results[field.session];
      if (!choices[field.key] || !decision || record.sessions[field.session]?.phase === 'cancelled') return score;
      const position = field.key === 'second' ? 1 : field.key === 'third' ? 2 : 0;
      const hit = choices[field.key] === decision.ids[position];
      score.total++;
      score.max += field.points;
      if (hit) {
        score.hits++;
        score.points += field.points;
      }
      return score;
    }, { total: 0, hits: 0, max: 0, points: 0 });
  }

  function rosterFrom(data) {
    const drivers = data?.MRData?.DriverTable?.Drivers || readDrivers(data).map(row => row.Driver);
    return drivers.filter(d => d?.driverId && d.familyName).map(d => ({
      id: d.driverId,
      name: [d.givenName, d.familyName].filter(Boolean).join(' ')
    }));
  }

  function historyRows(history, records) {
    const ordered = Object.values(records).sort((a, b) => b.season - a.season || b.round - a.round);
    const expanded = new Set(Array.from(history.querySelectorAll('details[open]'), item => item.dataset.record));
    history.replaceChildren(node('h3', '', 'История прогнозов'));
    if (!ordered.length) {
      history.append(node('p', 'subtle', 'Здесь появятся ваши сохранённые прогнозы.'));
      return;
    }
    const stats = ordered.map(completedScore).reduce((sum, score) => ({
      points: sum.points + score.points, hits: sum.hits + score.hits, total: sum.total + score.total
    }), { points: 0, hits: 0, total: 0 });
    history.append(node('p', 'subtle', stats.total
      ? 'Очки: ' + stats.points + ' · Точных ответов: ' + stats.hits + ' из ' + stats.total +
        ' (' + Math.round(100 * stats.hits / stats.total) + '%)'
      : 'Точность появится после публикации результатов.'));
    const list = node('div', 'product-history');
    for (const record of ordered) {
      const score = completedScore(record);
      const detail = node('details');
      detail.dataset.record = record.key;
      detail.open = expanded.has(record.key);
      let state = score.total ? score.points + ' из ' + score.max + ' очк.' : 'Ожидает сверки';
      if (Object.values(record.sessions).every(session => session.phase === 'cancelled')) state = 'Отменён';
      else if (record.unlisted) state = 'Нет в обновлённом календаре';
      detail.append(node('summary', '', ruGP(record.name) + ' · ' + record.season + ' · ' + state));
      const rows = node('ul');
      for (const field of fields) {
        const driver = record.choices[field.key];
        if (!driver) continue;
        const session = record.sessions[field.session];
        const decision = record.results[field.session];
        const position = field.key === 'second' ? 1 : field.key === 'third' ? 2 : 0;
        let result = 'ожидает классификации';
        if (session?.phase === 'cancelled') result = 'сессия отменена';
        else if (session?.phase === 'postponed') result = 'перенесена';
        else if (decision) result = driver === decision.ids[position] ? '+' + field.points + ' очк.' : '0 очк.';
        else if (canEdit(session, decision)) result = 'можно изменить';
        rows.append(node('li', '', field.label + ' — ' + (record.names[driver] || driver) + ' · ' + result));
      }
      detail.append(rows);
      list.append(detail);
    }
    history.append(list);
  }

  async function predictions(container, { signal } = {}) {
    if (!container || signal?.aborted) return;
    let records = readLocal(PREDICTIONS_KEY) || {};
    const online = () => navigator.onLine !== false && !document.hidden;
    const canPaint = () => !signal?.aborted && container.isConnected;
    const status = node('p', 'subtle product-status');
    status.setAttribute('role', 'status');
    const form = node('div', 'product-form');
    const history = node('div', 'product-history');
    container.replaceChildren(form, status, history);
    const loading = node('p', 'subtle', 'Проверяем расписание…');
    form.append(loading);
    historyRows(history, records);
    const initialYear = CURRENT_SEASON;
    const years = [...new Set([initialYear, ...Object.values(records).map(record => record.season)])];
    const calendars = new Map();
    const attempts = new Map();
    let active = null;
    let roster = [];
    let timer;
    let lastCalendarCheck = 0;
    let syncing = false;

    function save() {
      safeStorage.set(PREDICTIONS_KEY, JSON.stringify(records));
    }

    async function readCalendar(year, force = false) {
      const path = String(year) + '.json';
      const cached = readRaces(readCache(path, { allowStale: true })?.data || readSnapshot(path)?.data);
      if (cached.length && !calendars.has(year)) calendars.set(year, { races: cached, trusted: false });
      if (!online() || signal?.aborted || year < initialYear && calendars.has(year)) return;
      const result = await request(path, { force, signal, priority: year >= initialYear }).catch(() => null);
      const races = readRaces(result?.data);
      if (races.length) calendars.set(year, { races, trusted: result.source === 'network' });
    }

    function getUpcoming() {
      return Array.from(calendars.values()).flatMap(calendar => calendar.races)
        .map(race => ({ race, sessions: schedule(race) }))
        .filter(({ sessions }) => Object.values(sessions).some(session => canEdit(session)))
        .sort((a, b) => a.sessions.Race.start - b.sessions.Race.start)
        .at(0);
    }

    async function refreshCalendar(force) {
      lastCalendarCheck = Date.now();
      for (const year of years) {
        if (signal?.aborted) return;
        await readCalendar(year, force);
      }
      const now = new Date();
      if (!getUpcoming() && (now.getUTCMonth() >= 10 || now.getUTCFullYear() > initialYear)) {
        await readCalendar(initialYear + 1, force);
      }
      if (signal?.aborted) return;
      const next = getUpcoming();
      records = readLocal(PREDICTIONS_KEY) || records;
      const updated = {};
      for (const record of Object.values(records)) {
        const calendar = calendars.get(record.season);
        const race = calendar?.races.find(race => sameRace(record, race));
        if (race) {
          const sessions = schedule(race);
          if (!sessions.Sprint && record.sessions.Sprint) {
            sessions.Sprint = calendar.trusted
              ? { ...record.sessions.Sprint, phase: 'cancelled' }
              : record.sessions.Sprint;
          }
          updated[record.key] = { ...storedRecord(record, race, sessions), unlisted: false };
        } else {
          updated[record.key] = { ...record, unlisted: calendar?.trusted || record.unlisted };
        }
      }
      if (JSON.stringify(updated) !== JSON.stringify(records)) {
        records = updated;
        save();
      }

      if (active?.race.season !== next?.race.season || !roster.length) {
        const year = next?.race.season;
        if (year) {
          const rosterPath = year + '/drivers.json';
          roster = rosterFrom(readCache(rosterPath, { allowStale: true })?.data ||
            readSnapshot(rosterPath)?.data || readSnapshot(year + '/driverstandings.json')?.data);
          if (online()) {
            const result = await request(rosterPath, { signal, priority: true }).catch(() => null);
            const drivers = rosterFrom(result?.data);
            if (drivers.length) roster = drivers;
          }
        }
      }
      if (!signal?.aborted) active = next;
    }

    function renderForm() {
      if (!active) {
        form.replaceChildren(node('p', 'subtle', calendars.size
          ? 'Прогнозы откроются, когда в календаре появится следующая сессия.'
          : 'Расписание пока недоступно.'));
        return;
      }
      const focus = form.contains(document.activeElement) ? document.activeElement?.name : '';
      const { race, sessions } = active;
      const record = Object.values(records).find(record => sameRace(record, race));
      const selections = node('div', 'product-select-grid');
      const name = node('p', 'product-weekend', ruGP(race.raceName) + ' · ' + race.season);
      form.replaceChildren(name, selections,
        node('p', 'subtle product-rule', 'Победитель гонки — 3 очка. Поул и спринт — по 2. Точные места P2 и P3 — по 1. ' +
          'Сроки определяет время устройства, баллы хранятся в этом браузере.'));
      for (const field of fields) {
        const session = sessions[field.session];
        if (!session) continue;
        const label = node('label');
        label.append(node('span', '', field.label));
        const select = node('select', 'select');
        select.name = field.key;
        select.append(node('option', '', 'Выберите пилота'));
        select.options[0].value = '';
        for (const driver of roster) {
          const option = node('option', '', driver.name);
          option.value = driver.id;
          select.append(option);
        }
        const stored = record?.choices[field.key];
        if (stored && !roster.some(driver => driver.id === stored)) {
          const former = node('option', '', record.names[stored] || stored);
          former.value = stored;
          select.append(former);
        }
        select.value = stored || '';
        select.disabled = !roster.length || !canEdit(session, record?.results[field.session]);
        const hint = session.phase === 'cancelled' ? 'Сессия отменена'
          : session.phase === 'postponed' ? 'Ждём нового расписания'
            : !session.start ? 'Время старта пока неизвестно'
              : select.disabled && roster.length ? 'Приём прогнозов завершён'
                : 'До ' + textDate(session.start);
        label.append(select, node('small', 'subtle', hint));
        select.addEventListener('change', () => {
          records = readLocal(PREDICTIONS_KEY) || records;
          const previous = Object.values(records).find(record => sameRace(record, race));
          if (!canEdit(session, previous?.results[field.session])) {
            status.textContent = 'Сессия началась. Прогноз закрыт.';
            renderForm();
            return;
          }
          const chosen = select.value;
          const draft = storedRecord(previous, race, sessions);
          const duplicate = field.session === 'Race' && chosen && fields.some(other =>
            other.session === 'Race' && other.key !== field.key && draft.choices[other.key] === chosen);
          if (duplicate) {
            select.value = previous?.choices[field.key] || '';
            status.textContent = 'На каждом месте подиума должен быть разный пилот.';
            return;
          }
          if (chosen) {
            draft.choices[field.key] = chosen;
            draft.names[chosen] = roster.find(driver => driver.id === chosen)?.name || chosen;
          } else delete draft.choices[field.key];
          if (Object.keys(draft.choices).length) records[draft.key] = draft;
          else delete records[draft.key];
          save();
          status.textContent = 'Прогноз сохранён.';
          historyRows(history, records);
        });
        selections.append(label);
        if (focus === field.key && !select.disabled) select.focus({ preventScroll: true });
      }
      if (!roster.length) selections.append(node('p', 'subtle', 'Список пилотов этого сезона пока недоступен.'));
    }

    async function reconcile() {
      for (const record of Object.values(records)) {
        if (!canPaint() || document.hidden) return;
        if (record.unlisted) continue;
        const selections = new Set(fields.filter(field => record.choices[field.key]).map(field => field.session));
        for (const sessionKey of selections) {
          if (!canPaint() || document.hidden) return;
          const session = record.sessions[sessionKey];
          if (!session?.start || session.phase || Date.now() < session.start) continue;
          const [endpoint] = endpoints[sessionKey];
          const path = String(record.season) + '/' + record.round + '/' + endpoint + '.json';
          const observed = record.results[sessionKey];
          const interval = observed ? (Date.now() - session.start > 7 * DAY ? DAY : 15 * MINUTE) : 5 * MINUTE;
          if (Date.now() - (attempts.get(path) || observed?.checkedAt || 0) < interval) continue;
          const cached = !observed ? [
            readCache(path, { allowStale: true }), readSnapshot(path)
          ].find(entry => classification(entry?.data, record, sessionKey)) : null;
          let result = cached;
          if (online()) {
            attempts.set(path, Date.now());
            const fetched = await request(path, { force: true, signal, background: true }).catch(() => null);
            if (classification(fetched?.data, record, sessionKey)) result = fetched;
          }
          if (signal?.aborted) return;
          const ids = classification(result?.data, record, sessionKey);
          if (!ids || observed && result.source !== 'network') continue;
          records = readLocal(PREDICTIONS_KEY) || records;
          const latest = records[record.key];
          if (!latest || !fields.some(field => field.session === sessionKey && latest.choices[field.key])) continue;
          records[record.key] = { ...latest, results: { ...latest.results, [sessionKey]: {
            ids, checkedAt: result.source === 'network' ? Date.now() : 0
          } } };
          save();
          if (canPaint()) historyRows(history, records);
        }
      }
    }

    function setTimer() {
      clearTimeout(timer);
      if (!canPaint() || document.hidden) return;
      const now = Date.now();
      const deadlines = Object.values(active?.sessions || {}).filter(session => canEdit(session, null, now))
        .map(session => session.start - now + 5);
      timer = setTimeout(tick, Math.min(5 * MINUTE, ...deadlines));
    }

    async function tick() {
      if (!canPaint() || syncing) return;
      syncing = true;
      if (active) renderForm();
      try {
        if (!lastCalendarCheck || online() && Date.now() - lastCalendarCheck >= 5 * MINUTE) {
          await refreshCalendar(Boolean(lastCalendarCheck));
        }
        if (!canPaint()) return;
        renderForm();
        historyRows(history, records);
        await reconcile();
      } finally {
        syncing = false;
        setTimer();
      }
    }

    const resume = () => { if (!document.hidden) tick(); else clearTimeout(timer); };
    const reconnect = () => { lastCalendarCheck = 0; resume(); };
    document.addEventListener('visibilitychange', resume);
    window.addEventListener('online', reconnect);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', resume);
      window.removeEventListener('online', reconnect);
    }, { once: true });
    await tick();
  }

  const inlinePhotos = {};
  const publishers = {
    'Formula 1':['www.formula1.com'], 'Sky News':['news.sky.com'],
    'Aston Martin':['www.astonmartinf1.com'], 'Autosport':['autosport.com','www.autosport.com'],
    'Formula1News.co.uk': ['formula1news.co.uk', 'www.formula1news.co.uk'],
    'Mercedes-Benz Media': ['media.mercedes-benz.com'],
    FIA: ['fia.com', 'www.fia.com']
  };
  const labels = { official: 'Официально', media: 'СМИ', rumour: 'Неподтверждено' };

  function validatedNews(data) {
    if (data?.version !== 2 || !Number.isFinite(Date.parse(data.updatedAt)) ||
        !Array.isArray(data.items) || data.items.length > 60) return null;
    const seen = new Set();
    const valid = data.items.every(item => {
      try {
        const url = new URL(item.url);
        if (Date.parse(item.publishedAt) > Date.now() + 120000 || !Object.hasOwn(publishers, item.source) || !Object.hasOwn(labels, item.kind) ||
            !publishers[item.source].includes(url.hostname) || url.protocol !== 'https:' ||
            url.username || url.password || url.port || url.pathname === '/' ||
            typeof item.title !== 'string' || item.title.length > 250 ||
            !item.title.trim() || !Number.isFinite(Date.parse(item.publishedAt)) || seen.has(url.href)) return false;
        seen.add(url.href);
        return true;
      } catch { return false; }
    });
    return valid ? data : null;
  }

  async function getNews(url, signal) {
    const controller = new AbortController();
    const abort = () => controller.abort();
    if (signal?.aborted) return null;
    signal?.addEventListener('abort', abort, { once: true });
    const timer = setTimeout(abort, 4000);
    try {
      const response = await fetch(url, { signal: controller.signal, credentials: 'omit' });
      if (!response.ok) return null;
      const payload = await response.text();
      return payload.length <= 60_000 ? validatedNews(JSON.parse(payload)) : null;
    } catch { return null; }
    finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
    }
  }

  function stripName(value) {
    return ' ' + String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^a-z0-9а-я]+/g, ' ').trim() + ' ';
  }

  const teamAliases = { red_bull: ['red bull'], rb: ['racing bulls', 'visa cash app'], aston_martin: ['aston martin'] };
  const driverAliases = { max_verstappen: ['verstappen'], arvid_lindblad: ['lindblad'],
    ryo_hirakawa: ['hirakawa'], kevin_magnussen: ['magnussen'], mick_schumacher: ['mick schumacher'] };

  function favoriteAliases() {
    const favourites = Favs.read();
    const drivers = state.standings?.drivers || [];
    const aliases = favourites.driver.flatMap(id => {
      const driver = drivers.find(row => row.Driver?.driverId === id)?.Driver;
      return driver?.familyName ? [id, driver.familyName] : driverAliases[id] || [id];
    }).concat(favourites.team.flatMap(id => teamAliases[id] || [id]));
    return [...new Set(aliases.map(stripName).filter(alias => alias.trim().length > 2))];
  }

  function spoilerFree() { return safeStorage.get('f1tl:spoilerFree') === '1'; }

  function rankedNews(items) {
    const score = item => {
      const age = Date.now() - Date.parse(item.publishedAt);
      const important = item.story || /contract|signs|review|penalty|decision|resigns|controvers|sponsor|principal|appeal|ban\b|approves/i.test(item.title);
      return -age / DAY + (important && age < 3*DAY && item.kind !== 'rumour' ? 1.25 : 0)
          + (item.story && age < 3*DAY ? 1.5 : 0);
    };
    return items.slice().sort((a,b) => score(b)-score(a));
  }

  function renderNews(container, data, full, saved=false) {
    container.replaceChildren();
    if (!data) {
      container.append(node('p', 'subtle', 'Лента пока недоступна.'));
      return;
    }
    if (!data.items.length) {
      container.append(node('p','subtle','Пока нет публикаций.'));
      return;
    }
    const newest = Math.max(...data.items.map(i => Date.parse(i.publishedAt)));
    if (saved || Date.now()-newest > 48*60*MINUTE) {
      container.append(node('p','feed-warning','Архив ленты · последняя публикация ' +
        new Date(newest).toLocaleDateString('ru-RU')));
    }
    const aliases = full ? favoriteAliases() : [];
    const list = node('ul', 'product-news-list');
    const renderList = filtered => {
      const visible = filtered
        ? data.items.filter(item => aliases.some(alias => stripName(item.title).includes(alias) ||
          stripName(new URL(item.url).pathname).includes(alias)))
        : data.items;
      list.replaceChildren();
      const used = new Set();
      for (const item of rankedNews(visible).slice(0, full ? 60 : 2)) {
        const row = node('li');
        const href = node('a', '', item.title);
        href.href = item.url;
        href.target = '_blank';
        href.rel = 'noopener noreferrer';
        const body = node('div');
        const text = item.title + ' ' + new URL(item.url).pathname;
        const photo = /vasseur|вассёр/i.test(text) ? 'vasseur' :
          /aston[ -]martin/i.test(text) ? 'aston' : '';
        const illustrated = photo && !used.has(photo);
        if (illustrated) {
          const pic = node('img','editorial-img');
          pic.alt = photo === 'aston' ? 'Архив: болид Aston Martin, Япония, 2025' : 'Архив: Фред Вассёр, 2024';
          pic.loading = 'lazy';
          pic.decoding = 'async';
          pic.onerror = () => { pic.remove(); row.classList.remove('has-photo'); };
          pic.src = SITE ? SITE.base + 'assets/' + photo + '.jpg' : inlinePhotos[photo];
          row.classList.add('has-photo');
          row.append(pic);
          used.add(photo);
        }
        row.append(body);
        body.append(href);
        const date = new Date(item.publishedAt).toLocaleString('ru-RU', { dateStyle: 'medium', timeStyle: 'short' });
        const timestamp = node('time', '', !full ? new Date(item.publishedAt).toLocaleDateString('ru-RU',{day:'numeric',month:'short',timeZone:'UTC'}) : item.publishedAt.length===10 ? new Date(item.publishedAt).toLocaleDateString('ru-RU',{timeZone:'UTC'}) : date);
        timestamp.dateTime = item.publishedAt;
        const metadata = node('small', 'subtle');
        metadata.append(item.source + ' · ', timestamp);
        if (full || item.kind==='rumour') metadata.append(' · ' + labels[item.kind]);
        if (illustrated) metadata.append(' · Архивное фото');
        body.append(metadata);
        list.append(row);
      }
      if (!visible.length) list.append(node('li', 'subtle', 'В свежей ленте пока нет публикаций об избранном.'));
    };
    if (aliases.length) {
      const label = node('label', 'product-news-filter');
      const input = node('input');
      input.type = 'checkbox';
      label.append(input, document.createTextNode(' Только об избранном'));
      input.addEventListener('change', () => renderList(input.checked));
      container.append(label);
    }
    renderList(false);
    container.append(list);
  }

  // One snapshot shared by both screens. Unmounting one view doesn't cancel the other.
  let checkedAt = 0, currentNews = null, pendingNews = null;
  function refreshNews(primary, hasData) {
    if (pendingNews) return pendingNews;
    pendingNews = (async () => {
      // The hourly branch can still serve the old single-source edition after deploy.
      const published = primary && await getNews(primary);
      const feed = published?.items.length ? published :
        (!hasData || !primary ? await getNews(SITE.base + 'data/news.json') : null);
      if (feed && (feed.items.length || !hasData)) {
        currentNews = feed;
        checkedAt = Date.now();
      }
      return feed;
    })().finally(() => { pendingNews = null; });
    return pendingNews;
  }

  async function news(container, { full = false, signal } = {}) {
    if (!container || signal?.aborted) return;
    if (spoilerFree()) {
      if (!full) container.hidden = true;
      else container.replaceChildren(node('p', 'subtle', 'Лента скрыта в режиме без спойлеров.'));
      return;
    }
    container.hidden = false;
    const inline = document.getElementById('f1-news-snapshot');
    const primary = SITE && location.origin === 'https://oswarit.github.io' && SITE.base === '/f1-timeline/'
      ? 'https://raw.githubusercontent.com/Oswarit/f1-timeline/news-data/news.json' : null;
    let data = validatedNews(readLocal(NEWS_KEY));
    if (inline) {
      try { data = validatedNews(JSON.parse(inline.textContent)) || data; } catch {}
    }
    if (SITE && currentNews && Date.now() - checkedAt < 5*MINUTE &&
        (!data || Date.parse(currentNews.updatedAt) >= Date.parse(data.updatedAt))) {
      renderNews(container, currentNews, full, !navigator.onLine);
      return;
    }
    if (data) renderNews(container, data, full, true);
    else container.replaceChildren(node('p', 'subtle', 'Загружаем новости…'));
    if (!SITE || signal?.aborted || navigator.onLine === false && data) {
      if (!data) renderNews(container, null, full);
      return;
    }
    const remote = await refreshNews(primary, !!data);
    if (signal?.aborted || !container.isConnected || spoilerFree()) return;
    if (remote && (remote.items.length || !data) && (!data || Date.parse(remote.updatedAt) >= Date.parse(data.updatedAt))) {
      // Only a fully validated, at least equally recent snapshot replaces the local copy.
      safeStorage.set(NEWS_KEY, JSON.stringify(remote));
      renderNews(container, remote, full);
    } else if (!data) renderNews(container, null, full);
  }

  window.F1Product = Object.freeze({ predictions, news });
})();
