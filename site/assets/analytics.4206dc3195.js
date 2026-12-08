(() => {
  'use strict';

  const positiveInt = value => {
    const n = Number(value);
    return Number.isInteger(n) && n > 0 ? n : null;
  };
  const numeric = value => {
    if (value === null || value === undefined || String(value).trim() === '') return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  };
  const positive = value => {
    const n = numeric(value);
    return n > 0 ? n : null;
  };
  const formats = [0, 1, 2, 3].map(maximumFractionDigits => new Intl.NumberFormat('ru-RU', { maximumFractionDigits }));
  const fmt = (n, decimals = 0) => n === null ? '—' : formats[decimals].format(n);
  const mean = values => values.length ? values.reduce((sum, n) => sum + n, 0) / values.length : null;
  const median = values => {
    const sorted = values.slice().sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length ? (sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2) : null;
  };
  const upper = value => String(value || '').trim().toUpperCase();
  const color = value => /^#[0-9a-f]{6}$/i.test(value) ? value : '#8794a2';

  function raceStat(row) {
    if (!row) return null;
    const text = upper(row.positionText);
    const status = upper(row.status);
    const category = classifyResultStatus(row.status);
    const dns = ['W', 'DNS', 'F', 'NQ', 'DNQ', 'DNPQ'].includes(text) ||
      /DID NOT (?:START|(?:PRE-?)?QUALIFY)|WITHDREW|WITHDRAWN/.test(status) ||
      category === 'DNS' || category === 'WITHDRAWN';
    const dsq = ['D', 'E', 'DSQ', 'DQ', 'EX'].includes(text) || /DISQUALIFIED|EXCLUDED/.test(status);
    const lapped = category === 'LAPPED';
    const dnf = !dns && !dsq && (isActualDnf(row.status) || ['R', 'DNF'].includes(text) && !lapped);
    const classified = dns || dsq ? null
      : positiveInt(text) || ((!text || lapped && text === 'R') &&
          ['FINISHED', 'LAPPED'].includes(category) ? positiveInt(row.position) : null);
    const started = !dns && (positiveInt(row.laps) !== null || !dsq && (classified !== null || dnf));
    return {
      dns, dsq, dnf, started, classified,
      grid: started ? positiveInt(row.grid) : null,
      points: dns || dsq ? 0 : numeric(row.points),
      fastest: !dns && !dsq && isOfficialFastestLap(row)
    };
  }

  function qualifyPosition(row) {
    if (!row || /DISQUALIFIED|EXCLUDED|WITHDRAWN|DID NOT/.test(upper(row.status))) return null;
    if (row.positionText && !positiveInt(row.positionText)) return null;
    return ['Q1', 'Q2', 'Q3'].some(key => lapSeconds(row[key]) !== null)
      ? positiveInt(row.position) : null;
  }

  function metrics(rows) {
    const race = rows.flatMap(row => row?.race ? [raceStat(row.race)] : []);
    const qual = rows.map(row => qualifyPosition(row?.qual)).filter(n => n !== null);
    const positions = race.map(r => r.classified).filter(n => n !== null);
    const grids = race.map(r => r.grid).filter(n => n !== null);
    const starts = race.filter(r => r.started).length;
    const points = race.map(r => r.points).filter(n => n !== null);
    const total = points.length ? points.reduce((sum, n) => sum + n, 0) : null;
    return {
      starts, wins: positions.filter(n => n === 1).length, podiums: positions.filter(n => n <= 3).length,
      poles: qual.filter(n => n === 1).length, fastest: race.filter(r => r.fastest).length,
      pointsFinishes: points.filter(n => n > 0).length,
      dns: race.filter(r => r.dns).length, dsq: race.filter(r => r.dsq).length, dnf: race.filter(r => r.dnf).length,
      avgGrid: mean(grids), avgFinish: mean(positions), points: total,
      pointsPerRace: starts && total !== null && race.every(r => !r.started || r.points !== null) ? total / starts : null,
      hasRace: race.length > 0, hasQual: qual.length > 0
    };
  }

  function headToHead(rounds, a, b, position) {
    const tally = { a: 0, b: 0, ties: 0, count: 0 };
    for (const round of rounds) {
      const first = position(a.get(round));
      const second = position(b.get(round));
      if (first === null || second === null) continue;
      tally.count++;
      if (first < second) tally.a++;
      else if (first > second) tally.b++;
      else tally.ties++;
    }
    return tally;
  }

  function drawChart(id, labels, datasets, y = {}) {
    const canvas = document.getElementById(id);
    if (!canvas || !datasets.length) return;
    if (!window.Chart) {
      if (typeof ChartLib !== 'undefined' && ChartLib.waiting()) {
        ChartLib.then(() => {
          if (canvas.isConnected) drawChart(id, labels, datasets, y);
        });
      }
      return;
    }
    state.charts[id] = new Chart(canvas, {
      type: 'line', data: { labels, datasets },
      options: {
        responsive: true, maintainAspectRatio: false, animation: false,
        interaction: { intersect: false, mode: 'index' }, scales: { y }
      }
    });
  }

  function line(label, data, stroke, dashed = false) {
    return {
      label, data, borderColor: stroke, backgroundColor: stroke, borderDash: dashed ? [6, 4] : [],
      borderWidth: 2, pointRadius: 2, spanGaps: false
    };
  }

  const battleFilters = new WeakMap();

  function battle(container, { season, aId, bId, roundsA, roundsB }) {
    if (!container) return;
    destroyChartsIn(container);
    const seasonData = state.pageData.compare?.b;
    const a = roundsA || new Map();
    const b = roundsB || new Map();
    const actualRounds = [...new Set([...a.keys(), ...b.keys()].map(positiveInt).filter(Boolean))].sort((x, y) => x - y);
    const raceByRound = new Map((seasonData?.races || []).map(r => [Number(r.round), r]));
    const allRounds = [...new Set([...raceByRound.keys(), ...actualRounds])].filter(Boolean).sort((x, y) => x - y);
    const driverInfo = (id, values) => {
      const declared = seasonData?.drivers?.find(row => row.Driver.driverId === id);
      const measured = [...values.values()].at(-1);
      const result = measured?.race || measured?.qual;
      return {
        name: driverName(declared?.Driver || result?.Driver || { familyName: id }),
        team: result?.Constructor?.name || declared?.Constructors?.at(-1)?.name || '',
        championship: numeric(declared?.points), standing: positiveInt(declared?.position)
      };
    };
    const first = driverInfo(aId, a);
    const second = driverInfo(bId, b);
    const colA = color(teamColor(first.team));
    const colB = color(teamColor(second.team)) === colA ? '#9a86ce' : color(teamColor(second.team));
    const previous = battleFilters.get(container);
    const filters = previous?.season === season ? previous : {
      season, from: allRounds[0], to: actualRounds.at(-1) || allRounds.at(-1), manual: false
    };
    if (!filters.manual) filters.to = actualRounds.at(-1) || allRounds.at(-1);
    if (!allRounds.includes(filters.from)) filters.from = allRounds[0];
    if (!allRounds.includes(filters.to)) filters.to = actualRounds.at(-1) || allRounds.at(-1);
    battleFilters.set(container, filters);
    const option = n => `<option value="${n}">${n} · ${esc(ruGP(raceByRound.get(n)?.raceName || a.get(String(n))?.raceName || b.get(String(n))?.raceName || ''))}</option>`;
    container.innerHTML = `<div class="cmp-head">
      <div class="cmp-driver" style="--team:${colA}"><span class="eyebrow">${esc(first.team)}</span><h2>${esc(first.name)}</h2></div>
      <div class="cmp-vs">VS</div>
      <div class="cmp-driver right" style="--team:${colB}"><span class="eyebrow">${esc(second.team)}</span><h2>${esc(second.name)}</h2></div>
    </div>
    ${allRounds.length > 1 ? `<div class="f1-analytics-controls">
      <label>С этапа <select class="select" data-f1-battle-from>${allRounds.map(option).join('')}</select></label>
      <label>По этап <select class="select" data-f1-battle-to>${allRounds.map(option).join('')}</select></label>
    </div>` : ''}
    <div data-f1-battle-content aria-live="polite"></div>`;
    const from = container.querySelector('[data-f1-battle-from]');
    const to = container.querySelector('[data-f1-battle-to]');
    const output = container.querySelector('[data-f1-battle-content]');
    const render = () => {
      destroyChartsIn(output);
      if (from && to) {
        from.value = String(filters.from);
        to.value = String(filters.to);
      }
      const rounds = actualRounds.filter(round => round >= filters.from && round <= filters.to);
      if (!rounds.length) {
        output.innerHTML = '<p class="empty">Для выбранных этапов нет результатов пилотов.</p>';
        return;
      }
      const keys = rounds.map(String);
      const ma = metrics(keys.map(round => a.get(round)));
      const mb = metrics(keys.map(round => b.get(round)));
      const qual = headToHead(keys, a, b, row => qualifyPosition(row?.qual));
      const race = headToHead(keys, a, b, row => raceStat(row?.race)?.classified ?? null);
      const score = (name, duel) => `<div class="stat"><b>${duel.count ? `${duel.a} — ${duel.b}` : '—'}</b><span>${name}
        · сессий ${duel.count}${duel.ties ? ` · ничьих ${duel.ties}` : ''}</span></div>`;
      const raceCount = (m, key) => m.hasRace ? m[key] : null;
      const rows = [
        ['Очки в чемпионате · весь сезон', first.championship, second.championship, 2],
        ['Место в чемпионате · весь сезон', first.standing, second.standing],
        ['Очки в гонках', ma.points, mb.points, 2],
        ['Очки за старт', ma.pointsPerRace, mb.pointsPerRace, 2],
        ['Победы', raceCount(ma, 'wins'), raceCount(mb, 'wins')],
        ['Подиумы', raceCount(ma, 'podiums'), raceCount(mb, 'podiums')],
        ['Поулы', ma.hasQual ? ma.poles : null, mb.hasQual ? mb.poles : null],
        ['Лучшие круги', raceCount(ma, 'fastest'), raceCount(mb, 'fastest')],
        ['Гонки с очками', raceCount(ma, 'pointsFinishes'), raceCount(mb, 'pointsFinishes')],
        ['Средний финиш', ma.avgFinish, mb.avgFinish, 1],
        ['Средняя позиция старта', ma.avgGrid, mb.avgGrid, 1],
        ['Сходы', raceCount(ma, 'dnf'), raceCount(mb, 'dnf')],
        ['Дисквалификации', raceCount(ma, 'dsq'), raceCount(mb, 'dsq')],
        ['Нестарты', raceCount(ma, 'dns'), raceCount(mb, 'dns')],
        ['Старты', raceCount(ma, 'starts'), raceCount(mb, 'starts')]
      ];
      const row = ([name, av, bv, n]) => `<div class="cmp-row">
        <b class="cmp-val">${fmt(av, n)}</b><div class="cmp-mid"><span class="cmp-label">${name}</span></div>
        <b class="cmp-val right">${fmt(bv, n)}</b></div>`;
      const gp = round => ruGP(raceByRound.get(round)?.raceName || a.get(String(round))?.raceName || b.get(String(round))?.raceName || '');
      const raceLine = entry => {
        if (!entry) return '—';
        const s = raceStat(entry.race);
        const q = qualifyPosition(entry.qual);
        const status = s?.dsq ? 'DSQ' : s?.dns ? 'DNS' : s?.dnf ? 'сход' : '';
        const finish = [s?.classified ? `P${s.classified}` : '', status].filter(Boolean).join(' · ');
        return `<small>${esc(entry.race?.Constructor?.name || entry.qual?.Constructor?.name || '—')}</small>
          <div>${q ? `Q${q}` : 'Q —'} · ${finish || 'R —'} · ${fmt(s?.points ?? null, 2)} очк.</div>`;
      };
      output.innerHTML = `<div class="stat-grid cmp-duels">${score('Квалификации', qual)}${score('Гонки', race)}</div>
        <p class="subtle f1-analytics-source">Дуэль учитывает этапы, где у обоих есть время в квалификации или подтверждённое место в классификации гонки. Нестарты, дисквалификации и сходы без классификации исключены. Средняя стартовая позиция считается по известным местам на решётке. Очки за старт, победы и подиумы относятся к гонкам, без спринтов. Поул — первое место квалификации.</p>
        <div class="card cmp-table">${rows.map(row).join('')}</div>
        <div class="card f1-analytics-chart">
          <h2>Набор очков по ходу сезона</h2>
          <div class="chart-box"><canvas id="compareChart" role="img" aria-label="Накопленные очки за гонки в выбранном диапазоне"></canvas></div>
          <p class="subtle">По опубликованным результатам гонок в выбранном диапазоне. Пустая точка означает, что результат пилота отсутствует.</p>
        </div>
        <details class="f1-analytics-details">
          <summary>Результаты по этапам</summary>
          <div class="table-wrap"><table class="f1-analytics-table"><thead><tr><th scope="col">Этап</th><th scope="col">${esc(first.name)}</th><th scope="col">${esc(second.name)}</th></tr></thead><tbody>${
            rounds.map(n => `<tr><th scope="row">${n} · ${esc(gp(n))}</th><td>${raceLine(a.get(String(n)))}</td><td>${raceLine(b.get(String(n)))}</td></tr>`).join('')
          }</tbody></table></div>
        </details>`;
      const cumulative = input => {
        let total = 0;
        return keys.map(n => {
          const points = raceStat(input.get(n)?.race)?.points;
          if (points === null || points === undefined) return null;
          total += points;
          return total;
        });
      };
      drawChart('compareChart', keys.map(n => `R${n}`), [
        line(first.name, cumulative(a), colA), line(second.name, cumulative(b), colB, true)
      ], { beginAtZero: true });
    };
    container.onchange = event => {
      if (event.target === from) {
        filters.from = Number(from.value);
        filters.to = Math.max(filters.from, filters.to);
      } else if (event.target === to) {
        filters.to = Number(to.value);
        filters.from = Math.min(filters.from, filters.to);
      } else return;
      filters.manual = true;
      render();
    };
    render();
  }

  function neutralizationPeriods(messages) {
    const dated = messages.slice().filter(row => Number.isFinite(Date.parse(row.date)))
      .sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
    const periods = [];
    let active = null;
    const finish = end => {
      if (active && end > active.start) periods.push({ ...active, end });
      active = null;
    };
    for (const row of dated) {
      const date = Date.parse(row.date);
      const message = upper(row.message);
      const type = row.category === 'SafetyCar' && message.includes('VIRTUAL SAFETY CAR DEPLOYED') ? 'VSC'
        : row.category === 'SafetyCar' && message.includes('SAFETY CAR DEPLOYED') ? 'SC'
        : row.category === 'Flag' && row.flag === 'RED' && row.scope !== 'Sector' ? 'Красный флаг' : null;
      if (type && active?.type !== type) {
        finish(date);
        active = { type, start: date };
      } else if (active && row.scope === 'Track' && /^(?:TRACK CLEAR|GREEN FLAG|GREEN LIGHT)/.test(message)) {
        finish(date);
      } else if (active && row.flag === 'CHEQUERED' && row.scope === 'Track') {
        finish(date);
      }
    }
    return periods;
  }

  function timingRows(rows) {
    return rows.flatMap(row => (row.Timings || []).map(timing => ({
      lap: positiveInt(row.number),
      time: lapSeconds(timing.time), position: positiveInt(timing.position)
    }))).filter(lap => lap.lap);
  }

  function lapSeconds(value) {
    if (typeof value === 'number') return positive(value);
    const match = /^(?:(\d+):)?(\d+(?:\.\d+)?)$/.exec(String(value ?? '').trim());
    return match ? positive(Number(match[1] || 0) * 60 + Number(match[2])) : null;
  }

  function lapClock(value) {
    if (value === null || value === undefined) return '—';
    const ms = Math.round(value * 1000);
    return `${Math.floor(ms / 60000)}:${(ms % 60000 / 1000).toFixed(3).padStart(6, '0')}`;
  }

  function openLapRows(laps, positions, neutral) {
    const changes = positions.map(row => ({ date: Date.parse(row.date), position: positiveInt(row.position) }))
      .filter(row => Number.isFinite(row.date) && row.position).sort((a, b) => a.date - b.date);
    const chronological = laps.filter(row => positiveInt(row.lap_number))
      .slice().sort((a, b) => Number(a.lap_number) - Number(b.lap_number));
    let index = 0;
    let position = null;
    return chronological.map((row, i) => {
      const lap = Number(row.lap_number);
      const time = positive(row.lap_duration);
      const start = Date.parse(row.date_start);
      const end = time && Number.isFinite(start) ? start + time * 1000 : NaN;
      const next = chronological[i + 1];
      const nextBoundary = next && Number(next.lap_number) === lap + 1 ? Date.parse(next.date_start) : NaN;
      const crossing = Number.isFinite(end) ? end : nextBoundary;
      while (index < changes.length && changes[index].date <= crossing) position = changes[index++].position;
      const control = neutral.find(period => period.end > start && period.start <= crossing);
      return {
        lap, time, position: Number.isFinite(crossing) ? position : null,
        out: row.is_pit_out_lap === true, control: control?.type
      };
    });
  }

  function reliableStints(rows) {
    return rows.flatMap(row => {
      const start = positiveInt(row.lap_start);
      const end = positiveInt(row.lap_end);
      if (!start || !end || start > end) return [];
      const compound = upper(row.compound);
      const known = ['SOFT', 'MEDIUM', 'HARD', 'INTERMEDIATE', 'WET'].includes(compound);
      return [{ start, end, compound: known ? compound : 'UNAVAILABLE' }];
    }).sort((a, b) => a.start - b.start);
  }

  function buildStops(visits, published, stints, lastLap) {
    const byLap = new Map();
    for (const row of published) {
      const lap = positiveInt(row.lap);
      if (!lap || lastLap && lap > lastLap) continue;
      byLap.set(lap, { lap, stop: null, lane: lapSeconds(row.duration), confirmed: true, source: 'Jolpica' });
    }
    for (const row of visits) {
      const lap = positiveInt(row.lap_number);
      if (!lap || lastLap && lap > lastLap) continue;
      const publishedStop = byLap.get(lap);
      const stop = positive(row.stop_duration);
      const changed = stints.some((stint, i) => i > 0 && stint.start === lap + 1 &&
        stint.start === stints[i - 1].end + 1 && stint.compound !== 'UNAVAILABLE' &&
        stints[i - 1].compound !== 'UNAVAILABLE' && stint.compound !== stints[i - 1].compound);
      byLap.set(lap, {
        lap, stop, lane: positive(row.lane_duration) || positive(row.pit_duration) || publishedStop?.lane || null,
        confirmed: Boolean(stop || publishedStop?.confirmed || changed), source: 'OpenF1'
      });
    }
    return [...byLap.values()].sort((a, b) => a.lap - b.lap);
  }

  function taggedLaps(rows, stops, stints) {
    const inLaps = new Set(stops.map(stop => stop.lap));
    const inferredOut = new Set(stops.filter(stop => stop.confirmed).map(stop => stop.lap + 1));
    const laps = rows.map(row => ({
      ...row,
      pitIn: inLaps.has(row.lap),
      afterPit: !row.out && inferredOut.has(row.lap)
    }));
    const steady = lap => lap.time !== null && lap.lap > 1 && !lap.pitIn && !lap.out && !lap.afterPit && !lap.control;
    const samples = new Map();
    const clean = new Set(laps.filter(steady));
    for (const lap of clean) {
      const stint = stints.findIndex(s => lap.lap >= s.start && lap.lap <= s.end);
      if (!samples.has(stint)) samples.set(stint, []);
      samples.get(stint).push(lap);
    }
    for (const group of samples.values()) {
      if (group.length < 5) continue;
      const center = median(group.map(lap => lap.time));
      const deviation = median(group.map(lap => Math.abs(lap.time - center)));
      const threshold = Math.max(2.5, center * .03, 4 * deviation);
      for (const lap of group) lap.outlier = Math.abs(lap.time - center) > threshold;
    }
    return laps.map(lap => ({ ...lap, steady: clean.has(lap) }));
  }

  async function jolpicaPages(path, field, count, signal) {
    const rows = [];
    let offset = 0;
    for (let page = 0; page < 6; page++) {
      const query = `${path}?limit=100${offset ? `&offset=${offset}` : ''}`;
      const response = await request(query, { signal, priority: true }).catch(() => null);
      const group = readRaces(response?.data)[0]?.[field];
      if (!Array.isArray(group)) break;
      const returnedOffset = numeric(response.data?.MRData?.offset);
      if (returnedOffset !== null && returnedOffset !== offset) break;
      rows.push(...group);
      const actual = count(group);
      const total = numeric(response.data?.MRData?.total);
      if (!actual || total === null || offset + actual >= total || signal?.aborted) break;
      offset += actual;
    }
    return rows;
  }

  const strategySelections = new WeakMap();

  function strategy(container, { signal = null } = {}) {
    if (!container || signal?.aborted) return;
    if (strategySelections.get(container)?.signal === signal) return;
    const previous = strategySelections.get(container);
    const selections = { season: previous?.season || CURRENT_SEASON, round: previous?.round, signal };
    strategySelections.set(container, selections);
    let load = null;
    let race = null;
    let choices = [];
    let session = null;
    let currentSeries = [];
    let warnings = [];
    let analysisJob = null;

    container.innerHTML = `<div class="f1-analytics-heading"><h2>Strategy Lab</h2></div>
      <p class="subtle">Шины, темп и позиции в прошедших гонках. Шинные отрезки OpenF1 доступны с 2023 года. Для более ранних гонок хронометраж и пит-стопы зависят от покрытия Jolpica.</p>
      <div class="f1-analytics-controls">
        <label>Сезон <select class="select" data-f1-strategy-season>${Array.from({ length: CURRENT_SEASON - 1995 }, (_, i) =>
          `<option value="${CURRENT_SEASON - i}">${CURRENT_SEASON - i}</option>`).join('')}</select></label>
        <label>Гонка <select class="select" data-f1-strategy-race></select></label>
      </div>
      <div class="f1-analytics-controls" data-f1-strategy-drivers hidden>
        <label>Первый пилот <select class="select" data-f1-strategy-a></select></label>
        <label>Второй пилот <select class="select" data-f1-strategy-b></select></label>
        <label class="f1-analytics-check"><input type="checkbox" data-f1-strategy-filter checked> Скрыть аномальные круги</label>
      </div>
      <div data-f1-strategy-output aria-live="polite"></div>`;
    const seasonSelect = container.querySelector('[data-f1-strategy-season]');
    const raceSelect = container.querySelector('[data-f1-strategy-race]');
    const driverControls = container.querySelector('[data-f1-strategy-drivers]');
    const aSelect = container.querySelector('[data-f1-strategy-a]');
    const bSelect = container.querySelector('[data-f1-strategy-b]');
    const filter = container.querySelector('[data-f1-strategy-filter]');
    const output = container.querySelector('[data-f1-strategy-output]');
    seasonSelect.value = String(selections.season);

    function cancel() {
      load?.abort();
      analysisJob?.abort();
      destroyChartsIn(output);
    }
    signal?.addEventListener('abort', cancel, { once: true });
    const stillOpen = abort => !signal?.aborted && !abort.signal.aborted && container.isConnected;
    const display = text => {
      destroyChartsIn(output);
      output.innerHTML = `<p class="empty">${esc(text)}</p>`;
    };

    let publishedRaces = [];
    async function chooseSeason() {
      cancel();
      const abort = load = new AbortController();
      raceSelect.disabled = true;
      driverControls.hidden = true;
      raceSelect.innerHTML = '';
      display('Загружаем календарь…');
      const selected = Number(seasonSelect.value);
      selections.season = selected;
      const response = await request(`${selected}.json`, { signal: abort.signal, priority: true }).catch(() => null);
      if (!stillOpen(abort)) return;
      const start = r => Date.parse(`${r.date}T${r.time || '23:59:59Z'}`);
      publishedRaces = readRaces(response?.data).filter(r => {
        if (r.is_cancelled || r.isCancelled || !Number.isFinite(start(r)) || start(r) >= Date.now()) return false;
        if (Array.isArray(r.Results) && r.Results.length) return true;
        return start(r) + (r.time ? 150 * 60_000 : 0) <= Date.now();
      }).sort((a, b) => Number(b.round) - Number(a.round));
      raceSelect.innerHTML = publishedRaces.map(r => `<option value="${Number(r.round)}">${esc(ruGP(r.raceName))}</option>`).join('');
      raceSelect.disabled = !publishedRaces.length;
      if (publishedRaces.some(r => String(r.round) === selections.round)) raceSelect.value = selections.round;
      if (!publishedRaces.length) display('Календарь прошедших гонок недоступен.');
      else await chooseRace();
    }

    async function chooseRace() {
      cancel();
      const abort = load = new AbortController();
      const season = selections.season;
      race = publishedRaces.find(r => String(r.round) === raceSelect.value);
      selections.round = raceSelect.value;
      driverControls.hidden = true;
      session = null;
      choices = [];
      currentSeries = [];
      if (!race) return display('Выберите прошедшую гонку.');
      if (season === CURRENT_SEASON && safeStorage.get('f1tl:spoilerFree') === '1' && !Watch.has(`${season}-${race.round}`)) {
        output.innerHTML = `<p class="empty">Аналитика скрыта до просмотра гонки.</p>${Watch.button(season, race.round)}`;
        return;
      }
      display('Загружаем состав гонки…');
      const base = `${season}/${race.round}`;
      const results = await request(`${base}/results.json`, { signal: abort.signal, priority: true }).catch(() => null);
      if (!stillOpen(abort)) return;
      const ranked = readRaces(results?.data)[0]?.Results || [];
      choices = ranked.filter(r => r.Driver?.driverId && !raceStat(r)?.dns).map(r => ({
        id: r.Driver.driverId, number: positiveInt(r.number), name: driverName(r.Driver),
        team: r.Constructor?.name, result: r
      }));
      if (season >= 2023) {
        session = await findOpenF1Session(season, race, 'Race', { signal: abort.signal, priority: true }).catch(() => null);
        if (!stillOpen(abort)) return;
        const ended = Date.parse(session?.date_end);
        if (Number.isFinite(ended) && ended > Date.now()) session = null;
      }
      if (!choices.length && session?.session_key) {
        const key = Number(session.session_key);
        const opts = { signal: abort.signal, priority: true, season };
        const [classifications, drivers] = await Promise.all(['session_result', 'drivers'].map(endpoint =>
          openF1Get(`${endpoint}?session_key=${key}`, null, opts).catch(() => [])));
        if (!stillOpen(abort)) return;
        const byNumber = new Map(drivers.map(d => [Number(d.driver_number), d]));
        choices = classifications.filter(r => !r.dns && positiveInt(r.driver_number)).map(r => {
          const number = Number(r.driver_number);
          const d = byNumber.get(number);
          return {
            id: String(number), number, name: d?.full_name || d?.name_acronym || `№ ${number}`,
            team: d?.team_name, result: { laps: r.number_of_laps }, openOnly: true
          };
        });
      }
      if (!choices.length) return display('Опубликованная классификация гонки пока недоступна.');
      const opts = choices.map(r => `<option value="${esc(r.id)}">${esc(r.name)}</option>`).join('');
      aSelect.innerHTML = opts;
      bSelect.innerHTML = '<option value="">Без сравнения</option>' + opts;
      if (choices.length > 1) bSelect.value = choices[1].id;
      driverControls.hidden = false;
      await analyze();
    }

    async function analyze() {
      analysisJob?.abort();
      const abort = analysisJob = new AbortController();
      if (!race || !choices.length) return;
      currentSeries = [];
      warnings = [];
      const selected = [aSelect.value, bSelect.value].filter(Boolean).map(id => choices.find(d => d.id === id)).filter(Boolean);
      if (selected.length > 1 && selected[0].id === selected[1].id) return display('Выберите разных пилотов.');
      display('Загружаем отрезки и хронометраж…');
      const season = selections.season;
      const base = `${season}/${race.round}`;
      const key = positiveInt(session?.session_key);
      const opts = { signal: abort.signal, priority: true, season };
      const failed = [];
      const open = async (endpoint, driverNumber = null) => {
        if (!key || abort.signal.aborted) return [];
        const path = `${endpoint}?session_key=${key}${driverNumber ? `&driver_number=${driverNumber}` : ''}`;
        try {
          const result = await openF1GetResult(path, opts);
          if (result.data.length && ['stale', 'offline'].includes(result.freshness)) failed.push('Сохранённые данные OpenF1');
          return result.data;
        } catch {
          failed.push('Часть данных OpenF1 недоступна');
          return [];
        }
      };
      const [stints, pit, control, lapData] = await Promise.all([
        open('stints'), open('pit'), open('race_control'),
        Promise.all(selected.map(driver => driver.number ? Promise.all([
          open('laps', driver.number), open('position', driver.number)
        ]) : [[], []]))
      ]);
      if (!stillOpen(abort)) return;
      const neutral = neutralizationPeriods(control);
      const stopNeeded = selected.some((driver, i) =>
        !driver.openOnly && (!pit.some(r => Number(r.driver_number) === driver.number) ||
          pit.some(r => Number(r.driver_number) === driver.number && !positive(r.stop_duration)) || !lapData[i][0].length));
      const publishedPitStops = stopNeeded
        ? await jolpicaPages(`${base}/pitstops.json`, 'PitStops', rows => rows.length, abort.signal) : [];
      const series = await Promise.all(selected.map(async (driver, i) => {
        const [laps, pos] = lapData[i];
        const fromOpen = openLapRows(laps, pos, neutral);
        const openTimes = fromOpen.some(lap => lap.time !== null);
        const openPositions = fromOpen.some(lap => lap.position !== null);
        const localRows = !driver.openOnly && (!openTimes || !openPositions)
          ? await jolpicaPages(`${base}/drivers/${encodeURIComponent(driver.id)}/laps.json`, 'Laps',
            rows => rows.reduce((count, row) => count + (row.Timings?.length || 0), 0), abort.signal) : [];
        const fromJolpica = new Map(timingRows(localRows).map(row => [row.lap, row]));
        const fromTiming = new Map(fromOpen.map(row => [row.lap, row]));
        const knownLaps = [...new Set([...fromJolpica.keys(), ...fromTiming.keys()])].sort((a, b) => a - b);
        const rows = knownLaps.map(lap => ({
          ...fromTiming.get(lap), lap,
          time: fromTiming.get(lap)?.time ?? fromJolpica.get(lap)?.time ?? null,
          position: fromTiming.get(lap)?.position ?? fromJolpica.get(lap)?.position ?? null
        }));
        const matches = row => driver.number !== null && Number(row.driver_number) === driver.number;
        const driverStints = reliableStints(stints.filter(matches));
        const lastLap = positiveInt(driver.result.laps);
        const stops = buildStops(pit.filter(matches), publishedPitStops.filter(p => p.driverId === driver.id), driverStints, lastLap);
        return {
          driver, stints: driverStints, stops, knownPits: Boolean(pit.length || publishedPitStops.length),
          laps: taggedLaps(rows, stops, driverStints),
          source: [openTimes || openPositions ? 'OpenF1' : '', localRows.length ? 'Jolpica' : ''].filter(Boolean).join(' + '),
          start: positiveInt(driver.result.grid), lastLap
        };
      }));
      if (!stillOpen(abort)) return;
      currentSeries = series;
      warnings = [...new Set(failed)];
      if (!key && season >= 2023) warnings.push('OpenF1 не сопоставил выбранную сессию либо временно недоступен');
      if (!control.length) warnings.push('Нет сообщений дирекции для разметки нейтрализаций');
      paint();
    }

    function paint() {
      if (!currentSeries.length) return;
      destroyChartsIn(output);
      const used = lap => lap.time !== null && (!filter.checked || lap.steady && !lap.outlier);
      const baseline = lap => {
        const flags = [];
        if (lap.lap === 1) flags.push('стартовый круг');
        if (lap.pitIn) flags.push('пит-ин');
        if (lap.out) flags.push('пит-аут');
        if (lap.afterPit) flags.push('после пит-стопа');
        if (lap.control) flags.push(lap.control);
        if (lap.outlier) flags.push('аномалия');
        return flags.join(' · ');
      };
      const end = Math.max(1, ...currentSeries.flatMap(s => [s.lastLap || 0, ...s.laps.map(l => l.lap), ...s.stints.map(st => st.end)]));
      const classFor = compound => compound.toLowerCase();
      const sections = currentSeries.map(({ driver, stints, stops, knownPits, laps, source }) => {
        const times = laps.filter(used).map(lap => lap.time);
        const labels = stints.map(st => `<span class="f1-tyre f1-tyre--${classFor(st.compound)}" style="grid-column:${st.start} / ${st.end + 1}" title="Круги ${st.start}–${st.end}"></span>`).join('');
        const stintRows = stints.map(st => {
          const clean = laps.filter(l => l.lap >= st.start && l.lap <= st.end && used(l));
          return `<li><b>${st.compound === 'UNAVAILABLE' ? 'Состав неизвестен' : st.compound}</b>
            · круги ${st.start}–${st.end} · ${st.end - st.start + 1} кр. · медиана ${lapClock(median(clean.map(l => l.time)))} (${clean.length})</li>`;
        });
        const stopRows = stops.map(s => `<li>Круг ${s.lap} · ${s.confirmed ? 'пит-стоп' : 'пит-лейн, остановка не подтверждена'}
          · остановка ${s.stop === null ? '—' : `${fmt(s.stop, 3)} с`}
          · пит-лейн ${s.lane === null ? '—' : `${fmt(s.lane, 3)} с`} · ${s.source}</li>`);
        const flagged = laps.filter(l => baseline(l));
        return `<section class="f1-strategy-driver">
          <h3>${esc(driver.name)} <small class="subtle">${esc(driver.team || '')}</small></h3>
          <p>Подтверждённые пит-стопы ${knownPits ? stops.filter(s => s.confirmed).length : '—'} · медианный круг ${lapClock(median(times))} (${times.length})</p>
          ${stints.length ? `<div class="f1-stint-track" aria-hidden="true" style="--f1-stint-laps:${end}">${labels}</div>
            <ul class="f1-analytics-list">${stintRows.join('')}</ul>` : '<p class="subtle">Данные о шинных отрезках отсутствуют.</p>'}
          ${stopRows.length ? `<ul class="f1-analytics-list">${stopRows.join('')}</ul>` : ''}
          <p class="subtle">${source ? `Круги и позиции · ${source}` : 'Покругового хронометража нет.'}</p>
          ${flagged.length ? `<details class="f1-analytics-details"><summary>Особые круги</summary><ul class="f1-analytics-list">${flagged.map(l =>
            `<li>${l.lap} · ${baseline(l)} · ${lapClock(l.time)}</li>`).join('')}</ul></details>` : ''}
        </section>`;
      });
      const hasPace = currentSeries.some(s => s.laps.some(l => l.time !== null));
      const hasPositions = currentSeries.some(s => s.laps.some(l => l.position !== null));
      const graph = (id, name, y) => `<section class="f1-analytics-chart"><h3>${name}</h3>
        <div class="chart-box"><canvas id="${id}" role="img" aria-label="${y}"></canvas></div></section>`;
      output.innerHTML = `${warnings.length ? `<p class="subtle">${esc(warnings.join(' · '))}</p>` : ''}
        ${sections.join('')}
        ${hasPace ? graph('f1StrategyPace', 'Гоночный темп', 'Время круга в секундах') : ''}
        ${hasPositions ? graph('f1StrategyPositions', 'Позиции по кругам', 'Гоночная позиция') : '<p class="subtle">Покруговые позиции отсутствуют.</p>'}
        <p class="subtle f1-analytics-source">При включённом фильтре темп считается без стартового круга, заездов и выездов из боксов, известных нейтрализаций и замеров, отклоняющихся от медианы отрезка больше чем на максимум из 2,5 секунды, 3% или четырёх медианных отклонений. Проверка аномалий начинается с пяти чистых кругов. Для OpenF1 позиции сопоставлены по времени, поэтому могут расходиться с итоговой классификацией.</p>`;
      const chartLabels = Array.from({ length: end }, (_, i) => i + 1);
      const dataset = (get, includeGrid = false) => currentSeries.map((s, i) => {
        const byLap = new Map(s.laps.map(l => [l.lap, l]));
        const values = chartLabels.map(n => get(byLap.get(n)));
        if (includeGrid) values.unshift(s.start);
        return line(s.driver.name, values, i === 0 ? '#3494bd' : '#c46d56', i === 1);
      });
      if (hasPace) drawChart('f1StrategyPace', chartLabels,
        dataset(l => l && used(l) ? l.time : null), { ticks: { callback: lapClock } });
      if (hasPositions) drawChart('f1StrategyPositions', ['Старт', ...chartLabels],
        dataset(l => l?.position ?? null, true), { reverse: true, min: 1, ticks: { precision: 0 } });
    }

    container.onchange = event => {
      if (event.target === seasonSelect) {
        selections.round = undefined;
        chooseSeason();
      } else if (event.target === raceSelect) chooseRace();
      else if (event.target === aSelect || event.target === bSelect) analyze();
      else if (event.target === filter) paint();
    };
    container.onclick = event => {
      if (event.target.closest('[data-watch]')) queueMicrotask(() => { if (!signal?.aborted) chooseRace(); });
    };
    chooseSeason();
  }

  Object.assign(window.F1Analytics || (window.F1Analytics = {}), { battle, strategy });
})();
