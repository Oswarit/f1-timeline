function generateRaceStory(results, qualifying) {
  if (!results || !results.length) {
    return '<div class="empty">События гонки будут сформированы после завершения заезда.</div>';
  }
  const winner = results[0];
  const fastest = findOfficialFastestLap(results);
  
  const movers = results.map(x => ({
    driver: x.Driver,
    grid: Number(x.grid) || 0,
    pos: Number(x.position) || 0,
    delta: (Number(x.grid) || 0) - (Number(x.position) || 0)
  })).filter(x => x.grid > 0 && x.pos > 0);
  
  const biggestGain = movers.filter(x => x.delta > 0).sort((a, b) => b.delta - a.delta)[0];
  const biggestDrop = movers.filter(x => x.delta < 0).sort((a, b) => a.delta - b.delta)[0];
  const dnfs = results.filter(x => x.status && x.status !== 'Finished' && !/^\+\d+ Laps?$/.test(x.status) && x.status !== 'Lapped');

  return `
    <div class="race-story-grid">
      <div class="story-card">
        <div class="story-icon">${uiIcon('crash')}</div>
        <div class="story-label">Сходы (DNF)</div>
        <div class="story-val">${dnfs.length} ${ruPlural(dnfs.length, ['болид', 'болида', 'болидов'])}</div>
        <div class="story-sub">${dnfs.map(d => `${esc(d.Driver?.code || d.Driver?.familyName || '—')} (${esc(d.status || 'DNF')})`).slice(0, 3).join(', ') || 'Все пилоты финишировали'}</div>
      </div>
      <div class="story-card">
        <div class="story-icon">${uiIcon('finish')}</div>
        <div class="story-label">Чемпионский задел</div>
        <div class="story-val">+${fmtNum(winner.points)} ${ruPlural(winner.points, ['очко', 'очка', 'очков'])}</div>
        <div class="story-sub">Максимум очков у победителя этапа</div>
      </div>
    </div>
  `;
}

function formatCoordinates(lat, lon) {
  if (lat === null || lat === undefined || lon === null || lon === undefined) return 'Н/Д';
  const nLat = Number(lat);
  const nLon = Number(lon);
  if (!Number.isFinite(nLat) || !Number.isFinite(nLon)) return 'Н/Д';
  const latDir = nLat >= 0 ? 'N' : 'S';
  const lonDir = nLon >= 0 ? 'E' : 'W';
  return `${Math.abs(nLat).toFixed(4)}° ${latDir}, ${Math.abs(nLon).toFixed(4)}° ${lonDir}`;
}

function generateRaceStrategy(pitStops, results, season = null, openF1Stints = null) {
  if ((!pitStops || !pitStops.length) && !openF1Stints) {
    if (season && Number(season) < 2011) {
      return '<div class="empty">Официальная телеметрия пит-стопов не регистрировалась в протоколах до сезона 2011 года.</div>';
    }
    return '<div class="empty">Официальная телеметрия пит-стопов и шинной стратегии формируется для данного этапа.</div>';
  }
  const driversToRender = (results && results.length) ? results.slice(0, 20) : [];
  if (!driversToRender.length) return '<div class="empty">Нет данных о финишёрах для отображения стратегии.</div>';

  let maxLaps = 55;
  driversToRender.forEach(d => {
    const l = parseInt(d.laps);
    if (!isNaN(l) && l > maxLaps) maxLaps = l;
  });

  const adaptedData = StrategyAdapters.historical(pitStops || [], driversToRender, maxLaps);

  if (openF1Stints && typeof openF1Stints === 'object' && !openF1Stints.error) {
    driversToRender.forEach(d => {
      const list = openF1Stints[Number(d.number)] || openF1Stints[String(d.number)] || openF1Stints[Number(d.Driver?.permanentNumber)] || openF1Stints[String(d.Driver?.permanentNumber)] || openF1Stints[d.Driver?.driverId] || openF1Stints[d.Driver?.code];
      const info = adaptedData[d.Driver.driverId];
      if (!list?.length || !info) return;
      const lapsDone = parseInt(d.laps) || info.totalLaps;
      info.stints = list.map((st, idx) => {
        const stStart = Number(st.lap_start) || 1;
        const stEnd = Number(st.lap_end) || lapsDone;
        return new TyreStint({
          driverId: d.Driver.driverId,
          stintNumber: st.stint_number,
          compound: st.compound && st.compound !== 'UNKNOWN' ? st.compound : 'UNAVAILABLE',
          startLap: stStart,
          endLap: stEnd,
          laps: Math.max(1, stEnd - stStart + 1),
          pitDuration: info.pitStops[idx]?.duration || null,
          source: 'OPENF1'
        });
      });
    });
  }

  let tacticalInsight = '';
  if (driversToRender.length >= 2) {
    const p1 = driversToRender[0];
    const p2 = driversToRender[1];
    const p1Stops = adaptedData[p1.Driver.driverId]?.pitStops || [];
    const p2Stops = adaptedData[p2.Driver.driverId]?.pitStops || [];

    if (p1Stops.length && p2Stops.length) {
      const p1Lap = p1Stops[0].lap;
      const p2Lap = p2Stops[0].lap;
      const p1DurStr = p1Stops[0].duration ? `${esc(p1Stops[0].duration)}с` : '<span class="prov-badge prov-unavail">Н/Д</span>';
      const p2DurStr = p2Stops[0].duration ? `${esc(p2Stops[0].duration)}с` : '<span class="prov-badge prov-unavail">Н/Д</span>';
      const lapDelta = Math.abs(p1Lap - p2Lap);

      let tyreAdvantage = '';
      const p1Stints = adaptedData[p1.Driver.driverId]?.stints || [];
      const p2Stints = adaptedData[p2.Driver.driverId]?.stints || [];
      if (p1Stints.length >= 2 && p2Stints.length >= 2 && p1Stints[1].compound !== 'UNAVAILABLE') {
        const c1 = p1Stints[1].compound;
        const c2 = p2Stints[1].compound;
        if (c1 === c2) {
          tyreAdvantage = ` Смена на идентичный состав <b>${esc(c1)}</b>.`;
        } else {
          tyreAdvantage = ` Шинный выбор: <b>${esc(p1.Driver.familyName)}</b> (${esc(c1)}) против <b>${esc(p2.Driver.familyName)}</b> (${esc(c2)}).`;
        }
      }

      tacticalInsight = `
        <div class="tactical-insight-card">
          <div class="tactical-insight-title">
            <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/></svg> Тактический Undercut / Overcut анализ
          </div>
          <div style="font-size:12px;margin:0;color:var(--text);line-height:1.6">
            <div style="margin-bottom:6px">
              <b>Данные пит-стопов:</b> Борьба в топ-2 — <b>${esc(p1.Driver.familyName)}</b> заехал на круг ${p1Lap} (${p1DurStr}), <b>${esc(p2.Driver.familyName)}</b> заехал на круг ${p2Lap} (${p2DurStr}).
            </div>
            <div>
              <b>Тактическая дельта:</b> Разница окна первой смены: <b>${lapDelta} кр.</b> ${lapDelta > 0 ? (p1Lap < p2Lap ? 'Ранний пит-стоп (потенциальный undercut)' : 'Поздний пит-стоп (потенциальный overcut)') : 'Синхронный пит-стоп'}.${tyreAdvantage}
            </div>
          </div>
        </div>
      `;
    } else {
      tacticalInsight = `
        <div class="tactical-insight-card">
          <div class="tactical-insight-title">
            <svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/></svg> Тактический Undercut / Overcut анализ
            <span class="prov-badge prov-unavail">NOT ENOUGH DATA FOR UNDERCUT ANALYSIS</span>
          </div>
          <p style="font-size:12px;margin:0;color:var(--text-subtle)">
            Для лидеров гонки отсутствуют подтверждённые покруговые времена до и после пит-стопа для математического расчёта выигрыша от undercut.
          </p>
        </div>
      `;
    }
  }

  return `
    ${tacticalInsight}
    <div class="section-header-compact" style="margin-top:10px">
      <h3 class="h4">Шинная стратегия (${driversToRender.length} ${ruPlural(driversToRender.length, ['пилот', 'пилота', 'пилотов'])})</h3>
      <span class="subtle" style="font-size:12px">${(() => {
        if (openF1Stints && typeof openF1Stints === 'object' && !openF1Stints.error && Object.keys(openF1Stints).length > 0) {
          return 'Составы шин и отрезки: OpenF1 · пит-стопы: Jolpica';
        }
        if (openF1Stints === 'UNAVAILABLE' || openF1Stints === 'ERROR' || (openF1Stints && openF1Stints.error)) {
          return 'Отрезки по пит-стопам Jolpica · Составы шин недоступны (OpenF1)';
        }
        if (season && Number(season) < OPENF1_FIRST_SEASON) {
          return 'Отрезки по пит-стопам Jolpica · Составы шин публикуются с 2023 года (OpenF1)';
        }
        return 'Отрезки по пит-стопам Jolpica · составы шин загружаются…';
      })()}</span>
    </div>
    <div class="tyre-legend">
      <span class="stint-compound-soft">S · Soft</span><span class="stint-compound-medium">M · Medium</span><span class="stint-compound-hard">H · Hard</span><span class="stint-compound-inter">I · Inter</span><span class="stint-compound-wet">W · Wet</span>
    </div>
    <div class="strategy-container">
      ${driversToRender.map(d => {
        const did = d.Driver.driverId;
        const driverInfo = adaptedData[did] || { stints: [], pitStops: [], totalLaps: maxLaps };
        const stints = driverInfo.stints;
        const dStops = driverInfo.pitStops;
        const totalLaps = driverInfo.totalLaps;

        return `
          <div class="driver-strategy-row">
            <div class="driver-strategy-head">
              <div><b>P${esc(d.position)} · ${esc(driverName(d.Driver))}</b> <span class="subtle">(${esc(d.Constructor?.name || '')})</span></div>
              <span class="pill">${(() => {
                const n = stints[0]?.source === 'OPENF1' ? stints.length - 1 : dStops.length;
                return `${n} ${n === 1 ? 'смена шин' : n >= 2 && n <= 4 ? 'смены шин' : 'смен шин'}`;
              })()}</span>
            </div>
            <div class="stint-track-proportional">
              ${stints.map(st => {
                const pct = ((st.laps / totalLaps) * 100).toFixed(1);
                const isUnavail = st.compound === 'UNAVAILABLE';
                const compClass = st.getCompoundBadgeClass();
                const compShort = st.getCompoundShortLabel();
                const segLabel = isUnavail ? `S${st.stintNumber} · ${compShort}` : `${compShort} · ${esc(st.compound)}`;
                const tooltip = `Отрезок ${st.stintNumber}: ${st.startLap}–${st.endLap} кр. (${st.laps} кр.) [Состав шин: ${isUnavail ? 'Нет данных' : st.compound}]`;
                const pitPct = Math.min(100, Math.max(0, (st.endLap / totalLaps) * 100)).toFixed(1);
                const pitCallout = st.pitDuration ? `<div class="pit-callout" style="left: ${pitPct}%;" title="Пит-стоп: ${esc(st.pitDuration)}с"><span class="pit-badge">⏱ ${esc(st.pitDuration)}s</span></div>` : '';

                return `
                  <div class="stint-segment ${compClass}" data-stint="${st.stintNumber}" data-compound="${esc(st.compound)}" data-laps="${st.laps}" style="width: ${pct}%" title="${esc(tooltip)}">
                    ${segLabel} <small style="font-size:12px;opacity:0.85">(${st.laps} кр.)</small>
                  </div>
                  ${pitCallout}
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('')}
    </div>
    <div id="strategyTeammateDeltaBox">${renderTeammateStintDeltaHtml(results, adaptedData, season, openF1Stints, window._lastRaceLapsModel || null)}</div>
  `;
}

async function showShareableRaceReport(race, winner, results = [], pitStops = []) {
  if (!race) return;
  const raceSeason = Number(race.season || state.season);
  const winnerObj = winner || results[0] || null;
  const winnerName = winnerObj ? driverName(winnerObj.Driver) : (results.length ? '—' : 'Не загружено');
  const fastest = findOfficialFastestLap(results);
  const flText = fastest
    ? `${driverName(fastest.Driver)} (${fastest.FastestLap?.Time?.time || '—'})`
    : (raceSeason < 2004 ? 'Не регистрировался (до 2004 г.)' : (results.length ? '—' : 'Не загружено'));
  const pitCountText = pitStops.length
    ? `${pitStops.length}`
    : (raceSeason < 2011 ? 'Нет данных (до 2011 г.)' : (results.length ? '0' : 'Не загружено'));
  const medals = ['🥇', '🥈', '🥉'];
  const top3 = results.slice(0, 3).map((r, i) => `${medals[i] || `P${r.position}`} P${r.position}: ${driverName(r.Driver)} (${r.Constructor?.name || '—'}) — ${r.Time?.time || r.status || `${r.points} pts`}`).join('\n');
  const top5 = results.slice(0, 5).map(r => `  P${r.position}: ${driverName(r.Driver)} (${r.Constructor?.name || '—'}) - ${r.points} pts`).join('\n');
  const shareUrl = (typeof window !== 'undefined' && window.location?.href) ? window.location.href : './f1_timeline.html';
  const report = [
    `🏎️ F1 RACE REPORT: ${ruGP(race.raceName)} (${raceSeason || state.season})`,
    `Автодром: ${race.Circuit?.circuitName || '—'} · Дата: ${fmtSchedule(race)}`,
    `🏆 Победитель: ${winnerName} (${winnerObj?.Constructor?.name || '—'})`,
    `🏁 Подиум (Топ-3):`,
    top3 || '  (Результаты формируются)',
    `Лучший круг: ${flText}`,
    `🔧 Всего пит-стопов: ${pitCountText}`,
    `\n🏁 ТОП-5 ФИНИШЁРОВ:`,
    top5 || '  (Результаты формируются)',
    `🔗 ${shareUrl}`,
    `Сгенерировано в F1 Timeline 2.0`
  ].join('\n');

  const copyFallback = async () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(report);
        toast('Результаты гонки скопированы в буфер обмена');
        return true;
      } catch {}
    }
    toast('Результаты гонки подготовлены для шеринга');
    return false;
  };

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: `${ruGP(race.raceName)} (${raceSeason}) — Результаты F1`,
        text: report,
        url: shareUrl
      });
      toast('Результаты гонки отправлены');
      return report;
    } catch (err) {
      if (err && err.name === 'AbortError') return report;
      await copyFallback();
      return report;
    }
  }

  await copyFallback();
  return report;
}

function withTimeout(fnOrPromise, ms = CONFIG.timeout) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(new Error('timeout')), ms);
  const promise = typeof fnOrPromise === 'function' ? fnOrPromise(ctrl.signal) : fnOrPromise;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      ctrl.signal.addEventListener('abort', () => reject(new Error('timeout')), { once: true });
    })
  ]).finally(() => clearTimeout(timer));
}

async function loadRaceControlEvents(season, race) {
  const signal = window._modalAbortController?.signal;
  const session = await findOpenF1Session(season, race, 'Race', { signal });
  if (!session) return { status: 'UNAVAILABLE', events: [] };
  const messages = await openF1Get(`race_control?session_key=${session.session_key}`, null, { signal, season });
  if (!messages.length) return { status: 'UNAVAILABLE', events: [] };
  const events = [];
  messages.forEach(m => {
    const text = String(m.message || '').toUpperCase();
    let rc = null;
    if (m.category === 'SafetyCar' && text.includes('VIRTUAL SAFETY CAR DEPLOYED')) rc = 'VSC';
    else if (m.category === 'SafetyCar' && text.includes('SAFETY CAR DEPLOYED')) rc = 'SC';
    else if (m.category === 'Flag' && m.flag === 'RED') rc = 'RED';
    if (!rc) return;
    const lap = Number.isFinite(Number(m.lap_number)) && m.lap_number !== null ? Number(m.lap_number) : null;
    events.push({
      lap,
      type: rc === 'SC' ? 'SAFETY_CAR' : rc === 'VSC' ? 'VSC' : 'RED_FLAG',
      rcCategory: rc,
      badge: rc === 'SC' ? 't-badge-sc' : rc === 'VSC' ? 't-badge-vsc' : 't-badge-red',
      title: rc === 'SC' ? 'Safety Car: выезд автомобиля безопасности'
        : rc === 'VSC' ? 'Virtual Safety Car: режим виртуальной машины безопасности'
        : 'Красный флаг: гонка остановлена',
      desc: `Дирекция гонки (OpenF1): ${m.message}`,
      turn: null,
      progress: null,
      locationStatus: 'UNAVAILABLE'
    });
  });
  events.push(...stewardEvents(messages));
  return { status: 'OK', events };
}

function teamCarUrl(constructor, season) {
  const cId = typeof constructor === 'string' ? constructor : constructor?.constructorId;
  let slug = TEAM_LOGO_SLUGS[cId];
  if (!slug || !/^\d{4}$/.test(String(season))) return null;
  if (slug === 'kicksauber' && Number(season) >= 2026) slug = 'audi';
  return `https://media.formula1.com/image/upload/c_lfill,h_224/q_auto/d_common:f1:${season}:fallback:car:${season}fallbackcarright.webp/v1740000001/common/f1/${season}/${slug}/${season}${slug}carright.webp`;
}

async function fillTeamLeadersPane(id, season) {
  const box = $('#teamLeaders');
  if (!box || Number(season) !== CURRENT_SEASON) return;
  try {
    const entry = await TeamLeaders.load(id);
    if (!box.isConnected) return;
    box.innerHTML = TeamLeaders.heroHtml(entry.list);
    box.closest('.dp-hero')?.classList.toggle('has-leaders', entry.list.length > 0);
  } catch { /* no network or no wiki data: the hero simply stays without portraits */ }
}

async function fillTeamPitPane(id, season, races) {
  const box = $('#teamPitPane');
  if (!box) return;
  if (season < 2012) { box.innerHTML = '<div class="empty">Нет данных: пит-стопы публикуются с 2012 года.</div>'; return; }
  try {
    const pr = await buildPitRanking(season, races);
    if (!box.isConnected) return;
    const me = pr.rows.find(x => x.id === id);
    box.innerHTML = `
      ${me ? `<div class="stat-grid">
        <div class="stat"><b>P${me.rank}<small>/${pr.rows.length}</small></b><span>место среди команд</span></div>
        <div class="stat"><b>${me.median.toFixed(2)}</b><span>медиана, с</span></div>
        <div class="stat"><b>${me.best.sec.toFixed(2)}</b><span>лучший, с</span></div>
        <div class="stat"><b>${me.count}</b><span>стопов учтено</span></div>
      </div>
      <p class="subtle" style="font-size:12px;margin:8px 0 0">Лучший стоп команды: ${esc(me.best.driver)}, ${esc(me.best.raceName || '')}, круг ${esc(me.best.lap)}.</p>` : '<div class="empty">У этой команды нет учтённых пит-стопов в сезоне.</div>'}
      <h3 class="dp-h">Все команды сезона ${season}</h3>
      ${pitFailNote(pr)}${pitRankingHtml(pr, id)}`;
  } catch {
    if (box.isConnected) box.innerHTML = '<div class="empty">Не удалось загрузить пит-стопы: Jolpica не ответила.</div>';
  }
}

function computeTeamSeasonStats(teamId, resultRounds, qualRounds) {
  const st = { races: 0, wins: 0, podiums: 0, fastest: 0, dnf: 0, best: null, poles: 0, rows: [] };
  (resultRounds || []).slice().sort((a, b) => a.round - b.round).forEach(rr => {
    const cars = (rr.race?.Results || []).filter(x => x.Constructor?.constructorId === teamId);
    if (!cars.length) return;
    st.races++;
    cars.forEach(x => {
      const pos = Number(x.position);
      if (pos === 1) st.wins++;
      if (pos >= 1 && pos <= 3) st.podiums++;
      if (isOfficialFastestLap(x)) st.fastest++;
      if (isActualDnf(x.status)) st.dnf++;
      else if (pos >= 1 && (st.best === null || pos < st.best)) st.best = pos;
    });
    st.rows.push({
      round: rr.round, raceName: rr.raceName,
      cars: cars.map(x => ({ name: x.Driver.familyName, code: x.Driver.code, pos: Number(x.position), dnf: isActualDnf(x.status) })),
      points: cars.reduce((a, x) => a + (Number(x.points) || 0), 0)
    });
  });
  (qualRounds || []).forEach(q => {
    (q.race?.QualifyingResults || []).forEach(x => { if (x.position === '1' && x.Constructor?.constructorId === teamId) st.poles++; });
  });
  return st;
}

async function fillTeamSeasonPane(id, season, races, standing) {
  const logBox = $('#teamRaceLog');
  try {
    const [res, qual] = await Promise.all([
      loadSeasonRoundData(season, races, 'results'),
      loadSeasonRoundData(season, races, 'qualifying').catch(() => ({ rounds: [], failed: 1 }))
    ]);
    const st = computeTeamSeasonStats(id, res.rounds, qual.rounds);
    const qualCovered = !qual.failed && qual.rounds.length >= res.rounds.length;
    const grid = $('#teamSeasonStats');
    if (grid?.isConnected) {
      grid.innerHTML = `
        <div class="stat"><b>P${esc(standing.position)}</b><span>место в КК</span></div>
        <div class="stat"><b>${fmtNum(standing.points)}</b><span>очки команды</span></div>
        <div class="stat"><b>${fmtNum(standing.wins)}</b><span>победы</span></div>
        <div class="stat"><b>${st.podiums}</b><span>подиумов (по машинам)</span></div>
        <div class="stat"><b>${qualCovered ? st.poles : '—'}</b><span>поулов</span></div>
        <div class="stat"><b>${st.fastest}</b><span>лучших кругов</span></div>
        <div class="stat"><b>${st.dnf}</b><span>сходов (DNF)</span></div>
        <div class="stat"><b>${st.best ? 'P' + st.best : '—'}</b><span>лучший финиш</span></div>`;
    }
    if (!logBox?.isConnected) return;
    if (!st.rows.length) { logBox.innerHTML = '<div class="empty">Результаты этапов сезона пока недоступны.</div>'; return; }
    logBox.innerHTML = `${res.failed ? `<p class="subtle" style="font-size:12px;color:var(--amber, #ffb800)">Не удалось загрузить этапов: ${res.failed}. Цифры могут быть неполными.</p>` : ''}
      <div class="table-wrap"><table class="career-table">
        <thead><tr><th>Этап</th><th>Гран-при</th><th>Финиш машин</th><th class="num">Очки</th></tr></thead>
        <tbody>${st.rows.map(r => `<tr data-race="${esc(r.round)}" data-season="${esc(season)}" tabindex="0">
          <td>${esc(r.round)}</td>
          <td><b>${esc(ruGP(r.raceName, true))}</b></td>
          <td>${r.cars.map(c => `<span class="car-fin" title="${esc(c.name)}"><i>${esc(c.code || c.name.slice(0, 3).toUpperCase())}</i> <span class="pos-badge ${c.pos === 1 ? 'p1' : c.pos === 2 ? 'p2' : c.pos === 3 ? 'p3' : ''}">${c.dnf ? '✕' : c.pos}</span></span>`).join(' ')}</td>
          <td class="num"><b>${fmtNum(r.points)}</b></td>
        </tr>`).join('')}</tbody></table></div>
      <p class="subtle" style="font-size:12px;margin:10px 0 0">Очки в таблице — только за гонки (без спринтов), поэтому сумма может быть меньше очков в зачёте. Поулы, подиумы и лучшие круги считаются по результатам этапов. Источник: Jolpica F1.</p>`;
  } catch {
    if (logBox?.isConnected) logBox.innerHTML = '<div class="empty">Не удалось загрузить результаты этапов: Jolpica не ответила.</div>';
  }
}

function loadTeamHistory(teamId) {
  if (_teamHistoryCache.has(teamId)) return _teamHistoryCache.get(teamId);
  const task = (async () => {
    const total = async path => Number((await request(path)).data.MRData.total);
    const [seasonsRes, races, wins, p2, p3, fastest] = await Promise.all([
      request(`constructors/${teamId}/seasons.json?limit=100`),
      total(`constructors/${teamId}/races.json?limit=1`).catch(() => null),
      total(`constructors/${teamId}/results/1.json?limit=1`).catch(() => null),
      total(`constructors/${teamId}/results/2.json?limit=1`).catch(() => null),
      total(`constructors/${teamId}/results/3.json?limit=1`).catch(() => null),
      total(`constructors/${teamId}/fastest/1/results.json?limit=1`).catch(() => null)
    ]);
    const years = (seasonsRes.data.MRData.SeasonTable?.Seasons || []).map(x => Number(x.season)).sort((a, b) => a - b);
    if (!years.length) throw new Error('no seasons');
    const titles = (getEmbeddedSnapshot()?.endpoints?.['champions.json']?.constructors || [])
      .filter(x => x.constructor?.constructorId === teamId).map(x => x.season).sort((a, b) => a - b);
    const recentYears = years.filter(y => y >= 2016);
    const recent = (await mapLimit(recentYears, 3, async y => {
      const res = (isLiveSeasonPath(String(y)) ? null : readSnapshot(`${y}/constructorstandings.json`)) || await request(`${y}/constructorstandings.json`);
      const row = res ? readTeams(res.data).find(x => x.Constructor.constructorId === teamId) : null;
      return row ? { season: y, pos: Number(row.position) || null, pts: Number(row.points), wins: Number(row.wins) } : null;
    })).filter(Boolean);
    return {
      first: years[0], seasons: years.length, titles, recent,
      totals: { races, wins, podiums: wins !== null && p2 !== null && p3 !== null ? wins + p2 + p3 : null, fastest }
    };
  })();
  task.catch(() => _teamHistoryCache.delete(teamId));
  _teamHistoryCache.set(teamId, task);
  return task;
}

async function fillTeamHistoryPane(id, c, pal) {
  const box = $('#teamHistoryPane');
  if (!box) return;
  try {
    const h = await loadTeamHistory(id);
    if (!box.isConnected) return;
    const n = v => (v === null || v === undefined ? '—' : fmtNum(v));
    box.innerHTML = `
      <div class="dp-titles ${h.titles.length ? 'has' : ''}">
        ${h.titles.length
          ? `<span class="dp-trophy">${uiIcon('trophy')}</span><div><b>${h.titles.length}× чемпион конструкторов</b><small>${h.titles.join(' · ')}</small></div>`
          : `<div><b>В Формуле‑1 с ${h.first} года</b><small>${h.seasons} ${ruPlural(h.seasons, ['сезон', 'сезона', 'сезонов'])} в чемпионате под названием «${esc(c.name)}»</small></div>`}
      </div>
      <div class="stat-grid dp-totals">
        <div class="stat"><b>${n(h.totals.races)}</b><span>гонок</span></div>
        <div class="stat"><b>${n(h.totals.wins)}</b><span>побед</span></div>
        <div class="stat"><b>${n(h.totals.podiums)}</b><span>подиумов (по машинам)</span></div>
        <div class="stat"><b>${n(h.totals.fastest)}</b><span>лучших кругов</span></div>
        <div class="stat"><b>${h.first}</b><span>первый сезон</span></div>
        <div class="stat"><b>${h.seasons}</b><span>${ruPlural(h.seasons, ['сезон', 'сезона', 'сезонов'])} в чемпионате</span></div>
      </div>
      ${h.recent.length ? `<h3 class="dp-h">Последние сезоны</h3>
      <div class="table-wrap"><table class="career-table">
        <thead><tr><th>Сезон</th><th class="num">Место</th><th class="num">Очки</th><th class="num col-wins">Победы</th></tr></thead>
        <tbody>${h.recent.slice().reverse().map(s => `<tr class="${s.pos === 1 ? 'champ-row' : ''}" data-team="${esc(id)}" data-season="${s.season}" tabindex="0">
          <td><b>${s.season}</b></td>
          <td class="num">${s.pos === 1 ? uiIcon('trophy') + ' ' : ''}${s.pos ? 'P' + s.pos : '—'}</td>
          <td class="num"><b>${fmtNum(s.pts)}</b></td>
          <td class="num col-wins">${fmtNum(s.wins)}</td>
        </tr>`).join('')}</tbody></table></div>` : ''}
      <p class="subtle" style="font-size:12px;margin:14px 0 0">Jolpica ведёт историю под тем названием, которое у команды сейчас; её предшественники (например, Toro Rosso и AlphaTauri для Racing Bulls) учтены отдельно, поэтому цифры считаются только за этот период. Кубок конструкторов разыгрывается с 1958 года. Подиумы — по машинам: два автомобиля на подиуме одной гонки дают два. Источник: Jolpica F1.</p>`;
  } catch {
    if (box.isConnected) box.innerHTML = '<div class="empty">История команды недоступна: Jolpica не вернула данные.</div>';
  }
}

function teamHeroHtml({ c, pal, season, t }) {
  const flag = flagOf(c.nationality);
  const carUrl = teamCarUrl(c, season);
  return `<div class="dp-hero team-hero${Number(season) === CURRENT_SEASON && TeamLeaders.cached(c.constructorId)?.list?.length ? ' has-leaders' : ''}">
    <span class="hud-corner tl" aria-hidden="true"></span><span class="hud-corner tr" aria-hidden="true"></span><span class="hud-corner bl" aria-hidden="true"></span><span class="hud-corner br" aria-hidden="true"></span>
    <span class="dp-stripe"></span>
    <div class="dp-bignum" aria-hidden="true">P${esc(t.position)}</div>
    ${carUrl ? `<img class="dp-car" src="${carUrl}" alt="${esc(c.name)}" width="640" height="224" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : ''}
    <div class="dp-id">
      ${teamLogoHtml(c, season).replace('class="team-logo"', 'class="team-logo lg"')}
      <div class="dp-name">
        <div class="dp-team"><i></i>Кубок конструкторов · сезон ${season}</div>
        <h2>${esc(c.name)}</h2>
        <div class="dp-meta">${flag ? `<span class="dp-flag">${flag}</span>` : ''}${esc(ruNat(c.nationality) || '')}</div>
        ${Number(season) === CURRENT_SEASON ? `<div class="dp-leaders" id="teamLeaders">${TeamLeaders.heroHtml(TeamLeaders.cached(c.constructorId)?.list)}</div>` : ''}
      </div>
    </div>
    ${Favs.button('team', c.constructorId, true)}
    <div class="dp-signature">
      <div class="dp-plate" title="Место в Кубке конструкторов"><small>P</small><b>${esc(t.position)}</b></div>
      <div class="dp-code"><b>${fmtNum(t.points)}</b><small>очки</small></div>
      <div class="dp-code"><b>${fmtNum(t.wins)}</b><small>победы</small></div>
    </div>
    <div class="dp-palette" title="Палитра команды ${esc(c.name)}"><i style="background:${pal.p}"></i><i style="background:${pal.s}"></i><i style="background:${pal.a}"></i></div>
  </div>`;
}

function populateCircuitFilters() {
  const entries = Object.entries(TRACK_REGISTRY).map(([id, x]) => ({ id, ...x }));
  const seasons = [...new Set(entries.flatMap(x => x.seasons || []))].sort((a, b) => b - a);
  const countries = [...new Set(entries.map(x => x.country).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));

  $('#circuitSeasonFilter').innerHTML = '<option value="">Все сезоны</option>' +
    seasons.map(y => `<option value="${y}">${y}</option>`).join('');
  $('#circuitCountryFilter').innerHTML = '<option value="">Все страны</option>' +
    countries.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');

  const search = $('#circuitSearch');
  if (search) search.placeholder = `Поиск среди ${entries.length} ${ruPlural(entries.length, ['автодрома', 'автодромов', 'автодромов'])}…`;
  const availableCount = entries.filter(x => {
    const st = getCircuitAssetStatus(x.id);
    return st.status === 'AVAILABLE';
  }).length;
  const imgPct = entries.length ? Math.round((availableCount / entries.length) * 100) : 0;
  if ($('#circuitImageCount')) $('#circuitImageCount').textContent = `${imgPct}%`;
}

async function showCircuit(id) {
  const winSeq = WinSeq.next();
  const canonId = TRACK_ALIASES[id] || id;
  const entry = TRACK_REGISTRY[canonId] || {
    name: canonId, country: 'F1', locality: '', seasons: [], turns: 14, lengthKm: 5.0,
    lapRecord: 'N/A', recordHolder: 'N/A', recordTeam: 'N/A', recordYear: 2024
  };

  openModal(
    `<h2>${esc(entry.name)}</h2><p class="subtle">${entry.locality ? esc(entry.locality) + ', ' : ''}${esc(entry.country)}</p>`,
    '<div class="loading">Загрузка векторной схемы, поворотов, рекордов круга и метеосводки…</div>'
  );

  const turns = CIRCUIT_TURNS[canonId] || [];
  const embeddedPath = CIRCUIT_PATHS[canonId] || null;

  let svgContent = '';
  if (embeddedPath) {
    const turnMarkersSvg = turns.map((t, idx) => `
      <g class="turn-marker-wrapper" transform="translate(${(t.x * 500).toFixed(1)}, ${(t.y * 500).toFixed(1)})">
        <g class="turn-marker" data-turn="${t.number}" data-sector="${t.sector}" style="--marker-idx:${idx}" tabindex="0" role="group" aria-label="Поворот ${t.number}: ${esc(t.name)}">
          <rect x="-22" y="-22" width="44" height="44" class="turn-hitbox"/>
          <circle cx="0" cy="0" r="11" class="turn-bg"/>
          <text x="0" y="3.5" text-anchor="middle">${t.number}</text>
        </g>
      </g>
    `).join('');

    svgContent = `
      <div class="circuit-viewport" id="circuitViewport">
        <svg viewBox="0 0 500 500" class="circuit-svg-layer" id="circuitSvg">
          <path d="${embeddedPath}" class="track-base-path"/>
          <g id="turnsLayer">${turnMarkersSvg}</g>
        </svg>
      </div>
      <div class="lap-hud" id="circuitLapHud"></div>

    `;
  } else {
    svgContent = trackImg({ circuitId: canonId, circuitName: entry.name }, 'track-hero');
  }

  const turnsListHtml = turns.length ? `
    <h3 style="margin-top:22px">Схема поворотов (${turns.length})</h3>
    <div class="turn-list" id="turnList">
      ${turns.map(t => `
        <div class="turn-item" data-turn="${t.number}">
          <div>
            <b>T${t.number}</b> · ${esc(t.name)}
            <div class="subtle" style="font-size:12px">Сектор ${t.sector}${t.speedKph ? ` · ${t.speedKph} км/ч · G${t.gear}` : ''}</div>
          </div>
          ${t.drs ? '<span class="pill" style="color:var(--green)">DRS</span>' : ''}
        </div>
      `).join('')}
    </div>
  ` : `<p class="subtle" style="margin-top:14px">${_RAW_CIRCUIT_SECTORS[canonId]?.source ? 'Контур измерен по телеметрии OpenF1.' : 'Нет данных о поворотах.'}</p>`;

  const isSimRecord = (entry.lapRecordProvenance === 'SIMULATION') ||
                      (entry.recordSession && entry.recordSession.toLowerCase().includes('simulat')) ||
                      (entry.recordHolder && entry.recordHolder.toLowerCase().includes('симуляц')) ||
                      (entry.recordHolder && entry.recordHolder.toLowerCase().includes('projected'));
  const isSimQual = (entry.allTimeRecordProvenance === 'SIMULATION') ||
                    (entry.allTimeRecord && entry.allTimeRecord.toLowerCase().includes('simulat'));
  // рекорд квалификации записан одной строкой «1:15.915, пилот (команда, год)»: время и пилот показываются отдельно, как у рекорда гонки
  const qm = /^\s*([\d:.]+)\s*,\s*(.+)$/.exec(String(entry.allTimeRecord || ''));
  const qTime = qm ? qm[1] : (entry.allTimeRecord || '—'), qWho = qm ? qm[2] : '';
  const recordsCardHtml = `
    <div class="circuit-records-card">
      <div class="record-item">
        <span class="record-title">${isSimRecord ? '<span class="prov-badge prov-demo">ПРОЕКТНАЯ СИМУЛЯЦИЯ РЕКОРДА</span>' : '<span class="record-k">Рекорд круга в гонке</span>'}</span>
        <div class="record-time">${esc(entry.lapRecord || '—')}</div>
        <div class="record-driver">${esc(entry.recordHolder || 'Нет данных')}${entry.recordTeam || entry.recordYear ? ` <span class="subtle">· ${esc([entry.recordTeam, entry.recordYear].filter(Boolean).join(', '))}</span>` : ''}</div>
      </div>
      <div class="record-item">
        <span class="record-title">${isSimQual ? '<span class="prov-badge prov-sim">ПРОЕКТНАЯ СИМУЛЯЦИЯ ПОУЛА</span>' : '<span class="record-k">Рекорд квалификации</span>'}</span>
        <div class="record-time">${esc(qTime)}</div>
        ${qWho ? `<div class="record-driver">${esc(qWho)}</div>` : ''}
        <div class="record-session subtle">Текущая конфигурация трассы</div>
      </div>
    </div>
  `;

  const weatherCardHtml = `
    <div class="circuit-weather-card" id="circuitWeatherBox">
      <div class="loading">Загрузка метеоданных автодрома с Open-Meteo API…</div>
    </div>
  `;

  const modalBody = `
    <div class="modal-tabs" role="tablist">
      <button class="modal-tab active" role="tab" data-pane="track">Схема</button>
      <button class="modal-tab" role="tab" data-pane="telemetry">Телеметрия</button>
      <button class="modal-tab" role="tab" data-pane="history">История Гран-при</button>
    </div>

    <section class="modal-pane" data-pane="track" id="mTabTrackView">
      <div class="stat-grid" style="margin-bottom:16px">
        <div class="stat"><b>${entry.turns}</b><span>поворотов</span></div>
        <div class="stat"><b>${entry.lengthKm} км</b><span>длина круга</span></div>
        <div class="stat"><b>${esc(entry.firstGpYear || '—')}</b><span>первый Гран-при F1</span></div>
        <div class="stat"><b>${entry.drsZones || '—'}</b><span>зоны DRS</span></div>
      </div>
      ${svgContent}
      ${recordsCardHtml}
      ${weatherCardHtml}
      ${turnsListHtml}
    </section>
    <section class="modal-pane" data-pane="telemetry">
      <div id="circuitTelemetryBox"><div class="loading">Поиск последней гонки на трассе и загрузка телеметрии (OpenF1)…</div></div>
    </section>
    <section class="modal-pane" data-pane="history" id="mTabTrackHistory">
      <div id="circuitHistoryBox"><div class="loading">Загрузка всех Гран-при на этой трассе…</div></div>
    </section>
  `;

  openModal(
    `<h2>${esc(entry.name)}</h2><p class="subtle">${entry.locality ? esc(entry.locality) + ', ' : ''}${esc(entry.country)}</p>`,
    modalBody
  );

  if (entry.lat && entry.lon) {
    loadCircuitWeatherUI(entry.lat, entry.lon, 'circuitWeatherBox');
  }
  if (embeddedPath) GhostLap.mount($('#circuitLapHud'), $('#circuitViewport'), canonId);     // no sector times: no button

  if (embeddedPath) {
    {
      $$('.turn-marker').forEach(m => {
        m.addEventListener('click', () => {
          const num = Number(m.dataset.turn);
          $$('.turn-marker').forEach(x => x.classList.toggle('active', x === m));
          $$('.turn-item').forEach(x => {
            const match = Number(x.dataset.turn) === num;
            x.classList.toggle('active', match);
            if (match) x.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          });
        });
      });

      $$('.turn-item').forEach(item => {
        item.addEventListener('click', () => {
          const num = Number(item.dataset.turn);
          $$('.turn-item').forEach(x => x.classList.toggle('active', x === item));
          $$('.turn-marker').forEach(x => {
            const match = Number(x.dataset.turn) === num;
            x.classList.toggle('active', match);
          });
        });
      });
    }
  }

  initModalTabs($('#modalBody'), {
    telemetry: () => loadCircuitTelemetry(canonId),
    history: () => loadCircuitHistoryUI(canonId)
  });
}

async function circuitRaces(canonId) {
  const apiIds = [canonId, ...Object.keys(TRACK_ALIASES).filter(k => TRACK_ALIASES[k] === canonId && k !== canonId)];
  for (const cid of apiIds) {
    try {
      const races = readRaces((await request(`circuits/${cid}/results/1.json?limit=100`)).data);
      if (races.length) return races;
    } catch {}
  }
  return [];
}

async function loadCircuitTelemetry(canonId) {
  const box = $('#circuitTelemetryBox');
  try {
    const last = (await circuitRaces(canonId))
      .filter(r => Number(r.season) >= OPENF1_FIRST_SEASON && Date.parse(r.date) < Date.now())
      .at(-1);
    if (!box?.isConnected) return;
    if (!last) {
      box.innerHTML = '<div class="empty">На этой трассе не было гонок с 2023 года — OpenF1 не публикует более раннюю телеметрию.</div>';
      return;
    }
    const res = await request(`${last.season}/${last.round}/results.json`);
    const results = readRaces(res.data)[0]?.Results || [];
    const tel = await loadFastestLapTelemetry(last.season, last, results);
    if (!box.isConnected) return;
    renderTelemetry('circuitTelemetryBox', tel, `Лучший круг гонки ${last.season}`);
  } catch {
    if (box?.isConnected) renderTelemetry('circuitTelemetryBox', null);
  }
}

async function loadCircuitHistoryUI(canonId) {
  const container = $('#circuitHistoryBox');
  if (!container) return;
  try {
    const races = await circuitRaces(canonId);
    if (!container.isConnected) return;
    if (!races.length) {
      container.innerHTML = '<div class="empty">Jolpica не вернула этапов для этой трассы.</div>';
      return;
    }
    const wins = {};
    races.forEach(r => {
      const w = r.Results?.[0];
      if (w) wins[driverName(w.Driver)] = (wins[driverName(w.Driver)] || 0) + 1;
    });
    const topWinners = Object.entries(wins).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const rows = races.slice().reverse().map(r => {
      const winner = r.Results?.[0];
      return `<div class="history-row">
        <b class="history-year">${esc(r.season)}</b>
        <div class="history-main">
          <strong>${esc(ruGP(r.raceName))}</strong>
          <div class="subtle" style="font-size:12px">${winner ? `${uiIcon('trophy')} ${esc(driverName(winner.Driver))} · ${esc(winner.Constructor?.name || '—')}` : 'Результат не опубликован'}</div>
        </div>
        ${Number(r.season) >= 1950 ? `<button class="btn secondary sm" data-race="${esc(r.round)}" data-season="${esc(r.season)}">Открыть</button>` : ''}
      </div>`;
    }).join('');
    container.innerHTML = `
      <div class="stat-grid" style="margin:10px 0 14px">
        <div class="stat"><b>${races.length}</b><span>Гран-при на трассе</span></div>
        <div class="stat"><b>${esc(races[0].season)}</b><span>первый этап</span></div>
        ${topWinners.map(([n, c]) => `<div class="stat"><b>${c}</b><span>побед: ${esc(n)}</span></div>`).join('')}
      </div>
      <div class="history-list">${rows}</div>`;
  } catch {
    if (container.isConnected) container.innerHTML = '<div class="error-box">Не удалось загрузить историю этапов. Проверьте сеть.</div>';
  }
}

async function computeTeammateBattle(season, driverId, standings, signal = null) {
  const carOf = x => (x?.race || x?.qual)?.Constructor?.constructorId;
  const myRounds = await loadDriverSeasonRounds(season, driverId, signal);
  const myTeams = new Set([...myRounds.values()].map(carOf).filter(Boolean));
  const found = new Map((standings || []).filter(d => (d.Constructors || []).some(c => myTeams.has(c.constructorId))).map(d => [d.Driver?.driverId, d.Driver]));
  for (const team of myTeams) {
    const stint = [...myRounds.entries()].filter(([, x]) => carOf(x) === team).map(([round]) => round);
    for (const round of new Set([stint[0], stint.at(-1)])) {
      try {
        const res = await request(`${season}/${round}/results.json`, { signal });
        readRaces(res.data).forEach(rc => (rc.Results || []).forEach(x => {
          if (x.Constructor?.constructorId === team && x.Driver?.driverId) found.set(x.Driver.driverId, x.Driver);
        }));
      } catch {}
    }
  }
  found.delete(driverId);
  const candidates = [...found.entries()].filter(([tmId]) => tmId).map(([tmId, drv]) =>
    (standings || []).find(d => d.Driver?.driverId === tmId) || { Driver: drv, points: '0' });
  let best = null;
  for (const cand of candidates) {
    const tmRounds = await loadDriverSeasonRounds(season, cand.Driver.driverId, signal);
    const duel = { standing: cand, shared: 0, qA: 0, qB: 0, rA: 0, rB: 0 };
    myRounds.forEach((mine, round) => {
      const theirs = tmRounds.get(round);
      if (!theirs || carOf(mine) !== carOf(theirs)) return;
      duel.shared++;
      if (mine.qual && theirs.qual) Number(mine.qual.position) < Number(theirs.qual.position) ? duel.qA++ : duel.qB++;
      if (mine.race && theirs.race) Number(mine.race.position) < Number(theirs.race.position) ? duel.rA++ : duel.rB++;
    });
    if (duel.shared && (!best || duel.shared > best.shared)) best = duel;
  }
  return best;
}

function renderTeammateBattleHtml(teammateBattle, current, targetSeason) {
  const tm = teammateBattle?.standing;
  if (!tm) {
    return `
      <h3 style="margin-top:20px">Битва напарников (Teammate Battle)</h3>
      <div class="empty" style="padding:14px;background:var(--panel2);border-radius:10px;border:1px solid var(--line);font-size:12px">Данные напарника для текущего зачёта недоступны или пилот выступал без постоянного партнёра.</div>
    `;
  }
  const tmName = driverName(tm.Driver);
  const myPts = Number(current?.points) || 0;
  const tmPts = Number(tm.points) || 0;
  const totalTeamPts = myPts + tmPts;
  const pointsSharePct = totalTeamPts > 0 ? Math.round((myPts / totalTeamPts) * 100) : (myPts === 0 && tmPts === 0 ? 0 : 50);
  const { qA: myQualWins, qB: tmQualWins, rA: myRaceWins, rB: tmRaceWins, shared } = teammateBattle;

  return `
    <h3 style="margin-top:20px">Битва напарников (vs ${esc(tmName)}) <span class="subtle" style="font-size:12px;font-weight:600">· ${shared} ${ruPlural(shared, ['общий этап', 'общих этапа', 'общих этапов'])}</span></h3>
    <div class="h2h-container">
      <div class="h2h-card">
        <div class="h2h-title">Очки в сезоне ${targetSeason}</div>
        <div class="h2h-score">${myPts} — ${tmPts}</div>
        <div class="subtle" style="font-size:12px">Вклад в очки команды: <b>${pointsSharePct}%</b></div>
      </div>
      <div class="h2h-card">
        <div class="h2h-title">Квалификационная дуэль</div>
        <div class="h2h-score">${myQualWins} — ${tmQualWins}</div>
        <div class="subtle" style="font-size:12px">${myQualWins >= tmQualWins ? 'Впереди в квалификациях' : 'Позади напарника'}</div>
      </div>
      <div class="h2h-card">
        <div class="h2h-title">Финиш в гонках</div>
        <div class="h2h-score">${myRaceWins} — ${tmRaceWins}</div>
        <div class="subtle" style="font-size:12px">${myRaceWins >= tmRaceWins ? 'Чаще финиширует выше' : 'Позади напарника'}</div>
      </div>
    </div>
  `;
}

async function showDriver(id, season = state.season) {
  const winSeq = WinSeq.next();
  const targetSeason = Number(season);
  Deep.next = { path: `driver/${encodeURIComponent(id)}/${targetSeason}`, t: Date.now() };
  openModal('<h2>Профиль пилота</h2>', '<div class="loading" role="status">Загрузка профиля пилота…</div>', { dossier: true });
  const box = $('#modalBox');
  box.scrollTop = 0;
  const modalCtrl = window._modalAbortController;
  const active = () => WinSeq.n === winSeq && !modalCtrl.signal.aborted;

  try {
    const path = `${targetSeason}/driverstandings.json`;
    if (SnapshotStore.needs(path)) await SnapshotStore.ensure(path);
    if (!active()) return;
    const cleanId = String(id || '').trim().toLowerCase();
    const canonId = (typeof normalizeDriverId === 'function' ? normalizeDriverId(cleanId) : cleanId) || cleanId;
    const isDriverMatch = (dId) => {
      if (!dId) return false;
      const c = String(dId).trim().toLowerCase();
      if (c === cleanId || c === canonId) return true;
      if (typeof normalizeDriverId === 'function' && normalizeDriverId(c) === canonId) return true;
      return false;
    };

    let bundle = (Number(state.standings?.season) === targetSeason ? state.standings : null) ||
                 Object.values(state.pageData).find(x => x?.season === targetSeason && x.b?.drivers?.some(d => isDriverMatch(d.Driver?.driverId)))?.b;
    if (!bundle) {
      const snap = readSnapshot(`${targetSeason}/driverstandings.json`);
      if (snap?.data) bundle = { drivers: readDrivers(snap.data), season: targetSeason };
      else {
        try { bundle = await withTimeout(signal => loadSeasonBundle(targetSeason, { signal }), CONFIG.timeout); } catch {}
      }
    }
    if (!bundle && typeof getEmbeddedSnapshot === 'function') {
      const snap = getEmbeddedSnapshot();
      const payload = snap?.endpoints?.[`${targetSeason}/driverstandings.json`];
      if (payload) bundle = { drivers: readDrivers(payload), season: targetSeason };
    }
    if (!active()) return;
    let current = bundle?.drivers?.find(d => isDriverMatch(d.Driver?.driverId));
    const driverKey = current?.Driver?.driverId || canonId;
    let latestRounds;
    let paintSeason;
    const initialRounds = await loadDriverSeasonRounds(targetSeason, driverKey, modalCtrl.signal, {
      onFresh: rounds => {
        if (!active()) return;
        latestRounds = rounds;
        paintSeason?.();
      }
    });
    if (!active()) return;
    latestRounds = latestRounds || initialRounds;
    const first = [...latestRounds.values()].find(row => row.race || row.qual);
    const result = first?.race || first?.qual;
    const driverObj = current?.Driver || result?.Driver;
    const modalBody = $('#modalBody');
    releaseModalContent(modalBody);
    if (!driverObj) {
      modalBody.innerHTML = '<div class="empty">Нет данных об этом пилоте за выбранный сезон.</div>';
      return;
    }
    const teamName = current?.Constructors?.[0]?.name || result?.Constructor?.name || '—';
    const pal = teamPalette(teamName);
    const traits = computeDriverTraits(targetSeason);
    const trait = traits?.[driverObj.driverId] || null;
    const photo = Headshots.url(driverObj.code, 4);
    // напарник: другой пилот той же команды в зачёте сезона (у кого больше очков, если их несколько)
    const teamId = current?.Constructors?.[0]?.constructorId;
    const mate = teamId ? (bundle?.drivers || []).find(x => x.Driver?.driverId !== driverObj.driverId && x.Constructors?.[0]?.constructorId === teamId)?.Driver || null : null;
    const canCompare = Boolean(current && bundle?.drivers?.length > 1);
    // фото болида команды для фона шапки: только на сайте и только для своего сезона (scripts/build_car_photos.py)
    const carSet = SITE?.cars?.[String(targetSeason)];
    const carPick = teamId && carSet?.cars?.[teamId];
    const carBg = carPick ? { src: `${SITE.base}${carSet.dir}${teamId}-1280.webp`, small: `${SITE.base}${carSet.dir}${teamId}-640.webp`, ...carPick } : null;
    $('#modalTitle').innerHTML = `<h2>${esc(driverName(driverObj))}</h2><p class="subtle">${esc(teamName)} · Сезон ${targetSeason}</p>`;
    modalBody.innerHTML = `<div class="dp" style="--tp:${pal.p};--ts:${pal.s};--ta:${pal.a};--tc:${pal.tc}">
      ${driverHeroHtml({ d: driverObj, teamName, pal, season: targetSeason, trait, favId: driverObj.driverId || id, photo, carBg, mate, compare: canCompare })}
      <div class="modal-tabs" role="tablist">
        <button class="modal-tab active" role="tab" data-pane="overview">Сезон ${targetSeason}</button>
        <button class="modal-tab" role="tab" data-pane="log">Этапы</button>
        <button class="modal-tab" role="tab" data-pane="career">Карьера</button>
      </div>
      <section class="modal-pane" data-pane="overview">
      <div class="stat-grid" id="driverSeasonStats"></div>
      ${(() => { const rd = driverRadarData(targetSeason, driverObj.driverId); return rd ? `<h3 style="margin-top:20px">Профиль сезона ${targetSeason}</h3>${driverRadarHtml(rd, pal.p)}` : ''; })()}
      <!-- Driver Form (Last 5 races) -->
      <h3 style="margin-top:20px">Форма пилота (последние этапы)</h3>
      <div class="form-pills"></div>

      <!-- Teammate Battle (H2H): filled asynchronously -->
      <div id="teammateBattleBox"><h3 style="margin-top:20px">Битва напарников (Teammate Battle)</h3><div class="loading" style="padding:14px">Сравнение с напарником по этапам…</div></div>

            <div class="driver-progression-box">
        <div class="section-header-compact">
          <h3 class="h4">${uiIcon('chart')} Динамика по сезонам <span class="prov-badge prov-api">JOLPICA F1</span></h3>
          <div class="prog-tabs">
            <button class="prog-tab-btn active" data-metric="points">Очки</button>
            <button class="prog-tab-btn" data-metric="position">Место в зачете</button>
            <button class="prog-tab-btn" data-metric="wins">Победы</button>
          </div>
        </div>
        <div style="height:190px;position:relative">
          <canvas id="driverProgressionChart"></canvas>
        </div>
      </div>
      </section>
      <section class="modal-pane" data-pane="log"></section>
      <section class="modal-pane" data-pane="career"><div id="dpCareer"><div class="loading">Собираем карьеру с дебюта…</div></div></section>
      </div>`;
    const rendered = new Map();
    const write = (el, html) => {
      if (rendered.get(el) === html) return;
      el.innerHTML = html;
      rendered.set(el, html);
    };
    const stats = $('#driverSeasonStats'), form = $('#modalBody .form-pills'), log = $('#modalBody [data-pane="log"].modal-pane');
    paintSeason = () => {
      const scrollTop = box.scrollTop;
      const rows = [...latestRounds.values()].sort((a, b) => a.round - b.round);
      const races = rows.filter(r => r.race).map(r => ({ ...r.race, raceName: r.raceName, season: targetSeason, round: r.round }));
      const quals = rows.filter(r => r.qual).map(r => ({ ...r.qual, round: r.round }));
      const metric = driverSeasonMetrics(latestRounds);
      const finishes = races.map(r => Number(r.position)).filter(Number.isFinite);
      const avgFinish = finishes.length ? (finishes.reduce((sum, pos) => sum + pos, 0) / finishes.length).toFixed(1) : null;
      const statsRows = [
        [fmtNum(current?.points ?? (races.length ? metric.points : null)), `очки (${targetSeason})`],
        [current?.position ? 'P' + current.position : null, 'место в зачёте'],
        [current || races.length ? Math.max(Number(current?.wins) || 0, metric.wins) : null, 'победы'],
        [races.length ? metric.podiums : null, 'подиумы'], [quals.length ? metric.poles : null, 'поулы'],
        [races.length ? metric.fastest : null, 'лучшие круги'], [avgFinish, 'средний финиш'],
        [races.length ? metric.dnfs : null, 'сходы (DNF)']
      ];
      write(stats, statsRows.map(([v, label]) => `<div class="stat"><b>${esc(v ?? '—')}</b><span>${label}</span></div>`).join(''));
      write(form, races.slice(-5).reverse().map(r => {
        const p = Number(r.position);
        const cls = p === 1 ? 'p1' : p <= 3 ? 'podium' : p <= 10 ? 'points' : isActualDnf(r.status) ? 'dnf' : '';
        return `<span class="form-pill ${cls}" title="${esc(r.raceName || '')}: P${p}">P${p || '—'}</span>`;
      }).join('') || '<span class="subtle">Нет данных</span>');
      const tableScroll = log.querySelector('.table-wrap')?.scrollLeft || 0;
      const focusedRound = log.contains(document.activeElement) ? document.activeElement.closest('[data-race]')?.dataset.race : null;
      write(log, seasonLogHtml(races, quals));
      if (tableScroll) log.querySelector('.table-wrap')?.scrollTo({ left: tableScroll, behavior: 'instant' });
      if (focusedRound && !log.contains(document.activeElement)) {
        [...log.querySelectorAll('[data-race]')].find(row => row.dataset.race === focusedRound)?.focus({ preventScroll: true });
      }
      if (box.scrollTop !== scrollTop) box.scrollTop = scrollTop;
    };
    paintSeason();
    if (isLiveSeasonPath(path)) {
      request(path, { signal: modalCtrl.signal }).then(fresh => {
        if (!active()) return;
        const standing = readDrivers(fresh.data).find(d => isDriverMatch(d.Driver?.driverId));
        if (standing) { current = standing; paintSeason(); }
      }).catch(() => {});
    }
    ImageObserver.observeAll(modalBody);
    ChampionHall.decorateDossier();
    $('#modalBody .dp-compare')?.addEventListener('click', e => compareWith(driverObj.driverId, targetSeason, e.currentTarget.dataset.compareMate || null));
    if (!photo) upgradeHeroPhoto(driverObj);
    const careerBox = $('#dpCareer');
    initModalTabs($('#modalBody'), {
      career: () => loadDriverCareer(driverKey).then(c => renderCareerPane(careerBox, c, pal)).catch(() => {
        if (careerBox.isConnected) careerBox.innerHTML = '<div class="empty">Карьера этого пилота недоступна: Jolpica не вернула данные.</div>';
      })
    });

    if (window._driverModalTimer) clearTimeout(window._driverModalTimer);
    window._driverModalTimer = setTimeout(() => {
      const modalEl = document.getElementById('modal');
      const canvasEl = document.getElementById('driverProgressionChart');
      if (!modalEl || !modalEl.classList.contains('open') || !canvasEl || !canvasEl.isConnected) return;
      const draw = () => {
        if (active()) renderDriverProgressionChart(id, 'driverProgressionChart', $('#modalBody .prog-tab-btn.active')?.dataset.metric || 'points');
      };
      if (SnapshotStore.allDone) draw(); else SnapshotStore.whenAll().then(draw);
      computeTeammateBattle(targetSeason, current?.Driver?.driverId || canonId, bundle?.drivers, modalCtrl?.signal)
        .catch(() => null)
        .then(battle => {
          const box = document.getElementById('teammateBattleBox');
          if (active() && box?.isConnected) box.innerHTML = renderTeammateBattleHtml(battle, current, targetSeason);
        });
      $$('.prog-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          $$('.prog-tab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderDriverProgressionChart(id, 'driverProgressionChart', btn.dataset.metric);
        });
      });
    }, 50);
  } catch (err) {
    if (!active()) return;
    console.error('[SHOWDRIVER_CATCH_ERROR]', err);
    openModal('<h2>Ошибка загрузки</h2>', '<div class="error-box">Не удалось загрузить профиль пилота. Проверьте соединение.</div>');
  }
}

async function showTeam(id, season = state.season) {
  const winSeq = WinSeq.next();
  const targetSeason = Number(season);
  Deep.next = { path: `team/${encodeURIComponent(id)}/${targetSeason}`, t: Date.now() };
  openModal('<h2>Загрузка команды…</h2>', '<div class="loading">Получение показателей команды…</div>', { dossier: true });

  try {
    let bundle = Object.values(state.pageData).find(x => x?.season === targetSeason && x.b?.teams?.some(t => t.Constructor?.constructorId === id))?.b;
    if (!bundle) {
      try { bundle = await loadSeasonBundle(targetSeason); } catch {}
    }
    if (WinSeq.n !== winSeq) return;
    const t = bundle?.teams?.find(x => x.Constructor?.constructorId === id);
    if (!t) {
      openModal('<h2>Команда</h2>', '<div class="empty">Команда не найдена в выбранном сезоне.</div>');
      return;
    }
    const c = t.Constructor;
    const pal = teamPalette(c.name);
    const members = (bundle.drivers || []).filter(d => d.Constructors?.some(x => x.constructorId === id));
    const races = bundle.races || [];

    openModal(
      `<h2>${esc(c.name)}</h2><p class="subtle">${esc(ruNat(c.nationality) || 'F1')} · Сезон ${targetSeason}</p>`,
      `<div class="dp dp-team-page" style="--tp:${pal.p};--ts:${pal.s};--ta:${pal.a};--tc:${pal.tc}">
        ${teamHeroHtml({ c, pal, season: targetSeason, t })}
        <div class="modal-tabs" role="tablist">
          <button class="modal-tab active" role="tab" data-pane="overview">Сезон ${targetSeason}</button>
          <button class="modal-tab" role="tab" data-pane="pit">Пит-стопы</button>
          <button class="modal-tab" role="tab" data-pane="history">История</button>
        </div>
        <section class="modal-pane" data-pane="overview">
          <div id="teamSeasonStats" class="stat-grid">
            <div class="stat"><b>P${esc(t.position)}</b><span>место в КК</span></div>
            <div class="stat"><b>${fmtNum(t.points)}</b><span>очки команды</span></div>
            <div class="stat"><b>${fmtNum(t.wins)}</b><span>победы</span></div>
          </div>
          <h3 class="dp-h">Пилоты в сезоне ${targetSeason}</h3>
          <div class="driver-grid" style="margin-top:10px">
            ${members.map(d => `
              <div class="card" data-driver="${esc(d.Driver.driverId)}" data-season="${targetSeason}" role="button" tabindex="0" style="padding:14px;cursor:pointer">
                <b>${esc(driverName(d.Driver))}</b>
                <div class="subtle" style="font-size:12px;margin-top:4px">P${esc(d.position)} · ${fmtNum(d.points)} ${ruPlural(d.points, ['очко', 'очка', 'очков'])} · ${fmtNum(d.wins)} ${ruPlural(d.wins, ['победа', 'победы', 'побед'])}</div>
              </div>`).join('') || '<div class="empty">Состав не возвращён API.</div>'}
          </div>
          <h3 class="dp-h">Гонка за гонкой</h3>
          <div id="teamRaceLog"><div class="loading">Собираем результаты этапов…</div></div>
        </section>
        <section class="modal-pane" data-pane="pit"><div id="teamPitPane"><div class="loading">Считаем пит-стопы сезона…</div></div></section>
        <section class="modal-pane" data-pane="history"><div id="teamHistoryPane"><div class="loading">Собираем историю команды…</div></div></section>
      </div>`,
      { dossier: true }
    );
    const box = $('#modalBox');
    if (box) box.scrollTop = 0;
    landCardPhoto($('#modalBody .team-hero .team-logo img'), 'team');

    initModalTabs($('#modalBody'), {
      overview: () => { fillTeamSeasonPane(id, targetSeason, races, t); fillTeamLeadersPane(id, targetSeason); },
      pit: () => fillTeamPitPane(id, targetSeason, races),
      history: () => fillTeamHistoryPane(id, c, pal)
    });
  } catch (err) {
    if (WinSeq.n !== winSeq) return;
    console.error('SHOWTEAM_ERROR:', err);
    openModal('<h2>Ошибка</h2>', '<div class="error-box">' + esc(err?.message || String(err)) + '</div>');
  }
}

function generateRaceTimeline(results = [], pitStops = [], qualifying = [], race = {}, raceControl = []) {
  const events = [];

  events.push({
    lap: 1,
    type: 'START',
    badge: 't-badge-battle',
    title: 'Старт гонки',
    desc: 'Официальный старт заезда.',
    turn: null,
    progress: null,
    locationStatus: 'UNAVAILABLE'
  });

  (pitStops || []).forEach((ps, idx) => {
    const d = results.find(r => r.Driver?.driverId === ps.driverId);
    const dName = d ? driverName(d.Driver) : (ps.driverId || 'Пилот');
    const durStr = ps.duration ? `${ps.duration} с` : 'н/д';
    const pitLap = (ps.lap && !isNaN(Number(ps.lap))) ? Number(ps.lap) : null;
    events.push({
      lap: pitLap,
      type: 'PIT',
      badge: 't-badge-pit',
      title: `Пит-стоп: ${dName}`,
      desc: `Остановка #${ps.stop || idx + 1} на пит-лейн: ${durStr}`,
      turn: null,
      progress: null,
      locationStatus: 'UNAVAILABLE'
    });
  });

  (results || []).forEach(r => {
    if (isActualDnf(r.status)) {
      const parsedLaps = parseInt(r.laps, 10);
      const laps = (!isNaN(parsedLaps) && parsedLaps > 0) ? parsedLaps : null;
      events.push({
        lap: laps,
        type: 'DNF',
        badge: 't-badge-dnf',
        title: `Сход (${classifyResultStatus(r.status)}): ${driverName(r.Driver)}`,
        desc: `Причина: ${r.status || 'Сход'}${laps !== null ? ` на круге: ${laps}` : ''}`,
        turn: null,
        progress: null,
        locationStatus: 'UNAVAILABLE'
      });
    }
  });

  const fl = findOfficialFastestLap(results);
  if (fl && fl.FastestLap) {
    const fLap = (fl.FastestLap.lap && !isNaN(Number(fl.FastestLap.lap))) ? Number(fl.FastestLap.lap) : null;
    events.push({
      lap: fLap,
      type: 'FASTEST',
      badge: 't-badge-fastest',
      title: `Быстрый круг: ${driverName(fl.Driver)}`,
      desc: `Время: ${fl.FastestLap.Time?.time || '—'} на ср. скорости: ${fl.FastestLap.AverageSpeed?.speed || '—'} км/ч`,
      turn: null,
      progress: null,
      locationStatus: 'UNAVAILABLE'
    });
  }

  results.slice(0, 3).forEach(r => {
    if (Number(r.grid) > Number(r.position)) {
      events.push({
        lap: null,
        type: 'POSITION_GAIN',
        badge: 't-badge-battle',
        title: `Выигрыш позиций (Race-wide): ${driverName(r.Driver)}`,
        desc: `Прорыв за гонку: с P${r.grid} до P${r.position} (+${Number(r.grid) - Number(r.position)})`,
        turn: null,
        progress: null,
        locationStatus: 'UNAVAILABLE'
      });
    }
  });

  (raceControl || []).forEach(ev => events.push(ev));

  events.sort((a, b) => {
    const la = a.lap !== null ? a.lap : 9999;
    const lb = b.lap !== null ? b.lap : 9999;
    return la - lb;
  });
  return events;
}

function renderRaceTimelineHtml(events = [], circuitId = '') {
  if (!events.length) return '';

  const rcEvents = events.filter(e => e.type === 'SAFETY_CAR' || e.type === 'VSC' || e.type === 'RED_FLAG' || !!e.rcCategory);
  const scEvents = events.filter(e => e.type === 'SAFETY_CAR' || e.rcCategory === 'SC');
  const vscEvents = events.filter(e => e.type === 'VSC' || e.rcCategory === 'VSC');
  const redEvents = events.filter(e => e.type === 'RED_FLAG' || e.rcCategory === 'RED');

  return `
    <div class="race-timeline-wrap" style="margin:20px 0;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
        <h3 style="margin:0;font-size:1.1rem">Хронология гонки</h3>
      </div>
      <div class="timeline-filter-bar" id="timelineFilters" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
        <button class="timeline-filter-btn active btn secondary sm" data-filter="ALL">Все (${events.length})</button>
        ${rcEvents.length ? `<button class="timeline-filter-btn btn secondary sm" data-filter="RC">${uiIcon('flag')} Дирекция / Флаги (${rcEvents.length})</button>` : ''}
        ${scEvents.length ? `<button class="timeline-filter-btn btn secondary sm" data-filter="SC"><span class="pill t-badge-sc" style="font-size:12px;padding:1px 5px">SC</span> (${scEvents.length})</button>` : ''}
        ${vscEvents.length ? `<button class="timeline-filter-btn btn secondary sm" data-filter="VSC"><span class="pill t-badge-vsc" style="font-size:12px;padding:1px 5px">VSC</span> (${vscEvents.length})</button>` : ''}
        ${redEvents.length ? `<button class="timeline-filter-btn btn secondary sm" data-filter="RED"><span class="pill t-badge-red" style="font-size:12px;padding:1px 5px">RED</span> (${redEvents.length})</button>` : ''}
        <button class="timeline-filter-btn btn secondary sm" data-filter="PIT">Пит-стопы</button>
        <button class="timeline-filter-btn btn secondary sm" data-filter="DNF">Сходы (DNF)</button>
        <button class="timeline-filter-btn btn secondary sm" data-filter="FASTEST">Быстрый круг</button>
        <button class="timeline-filter-btn btn secondary sm" data-filter="BATTLE">Борьба</button>
        ${events.some(e => e.type === 'OVERTAKE') ? `<button class="timeline-filter-btn btn secondary sm" data-filter="OVERTAKE">Обгоны (${events.filter(e => e.type === 'OVERTAKE').length})</button>` : ''}
        ${events.some(e => ['PENALTY', 'INVESTIGATION', 'STEWARD', 'DELETED'].includes(e.type)) ? `<button class="timeline-filter-btn btn secondary sm" data-filter="STEWARDS">Стюарды (${events.filter(e => ['PENALTY', 'INVESTIGATION', 'STEWARD', 'DELETED'].includes(e.type)).length})</button>` : ''}
      </div>
      <div class="tl-replay" id="tlReplay">
        <button type="button" class="btn secondary sm" id="tlPlay" aria-pressed="false">▶ Воспроизвести гонку</button>
        <div class="tl-progress" aria-hidden="true"><i id="tlBar"></i></div>
        <span class="tl-lap" id="tlLap" aria-live="polite"></span>
      </div>
      <div class="timeline-list" id="timelineList" style="display:flex;flex-direction:column;gap:8px;">
        ${events.map((ev, i) => `
          <div class="timeline-node" data-type="${ev.type}" data-rc="${ev.rcCategory || ''}" style="display:grid;grid-template-columns:auto auto 1fr auto;align-items:center;gap:12px;padding:10px 14px;background:var(--panel2);border:1px solid var(--line);border-radius:8px;">
            <span style="font-weight:800;font-size:12px;color:var(--text-bright);min-width:55px;">${ev.lap !== null && ev.lap !== undefined ? `Круг ${ev.lap}` : 'Гонка'}</span>
            <span class="t-badge ${ev.badge} ${ev.rcCategory ? 'rc-trigger-inline' : ''}" data-rc="${ev.rcCategory || ''}" style="font-weight:700;font-size:12px;padding:3px 8px;border-radius:6px;${ev.rcCategory ? 'cursor:pointer' : ''}">${tlLabel(ev.type)}</span>
            <div>
              <div style="font-weight:700;font-size:13px">${esc(ev.title)}</div>
              <div class="subtle" style="font-size:12px">${esc(ev.desc)}</div>
            </div>
            <span class="subtle" style="font-size:12px">${ev.locationStatus === 'DERIVED REPLAY POSITION' ? `${uiIcon('pin')} Пит-лейн` : `${uiIcon('pin')} N/A`}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}


// A single lit WebGL mesh. Local, illustrative scenery; telemetry-derived centreline.
function yasModel(host){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const canvas=document.createElement('canvas'), panel=document.createElement('div');
  const gl=canvas.getContext('webgl',{antialias:true,preserveDrawingBuffer:true});
  if(!gl)return;
  let frame=0, angle=-8, dead=false;
  function clean(){
    if(dead)return;
    dead=true;
    cancelAnimationFrame(frame);
    panel.remove();
    host.classList.remove('yas-live');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  canvas.addEventListener('webglcontextlost',clean,{once:true});
  try{
    const verts=[];
    function tri(a,b,c,rgb,k=1){
      for(const p of [a,b,c])verts.push(...p,(rgb>>16)*k/255,((rgb>>8)&255)*k/255,(rgb&255)*k/255);
    }
    function quad(a,b,c,d,rgb,k=1){tri(a,b,c,rgb,k);tri(a,c,d,rgb,k)}
    function slab(pts,z,h,top,side=top){
      const corners=pts.map(([x,y])=>[x,y,z+h]);
      corners.forEach((a,i)=>{
        const b=corners[(i+1)%pts.length];
        if(i>0&&i<pts.length-1)tri(corners[0],a,b,top);
        if(h){
          const dx=b[0]-a[0],dy=b[1]-a[1];
          quad(a,b,[b[0],b[1],z],[a[0],a[1],z],side,.54+.32*(.7*dx-.6*dy)/(Math.hypot(dx,dy)||1));
        }
      });
    }
    function block(x,y,z,w,d,h,colour,t=0,side=colour){
      const c=Math.cos(t),s=Math.sin(t);
      slab([[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>
        [x+(w*u*c-d*v*s)/2,y+(w*u*s+d*v*c)/2]),z,h,colour,side);
    }
    const path=host.querySelector('#yas-lap'),length=path.getTotalLength(),line=[],count=520,phi=110*Math.PI/180;
    if(!(length>0))throw Error('Missing track');
    for(let i=0;i<count;i++){
      const p=path.getPointAtLength(i*length/count),x=p.x-250,y=p.y-246;
      line.push([20+x*Math.cos(phi)-y*Math.sin(phi),25+x*Math.sin(phi)+y*Math.cos(phi)]);
    }
    function ribbon(width,z,top,side){
      const pairs=line.map(([x,y],i)=>{
        const a=line[(i+count-1)%count],b=line[(i+1)%count],norm=width/Math.hypot(b[0]-a[0],b[1]-a[1]);
        const u=(b[1]-a[1])*norm,v=(a[0]-b[0])*norm;
        return [[x-u,y-v,z],[x+u,y+v,z]];
      });
      pairs.forEach(([a,b],i)=>{
        const [c,d]=pairs[(i+1)%count];
        quad(a,b,d,c,typeof top==='function'?top(i):top);
        if(side)for(const [p,q] of [[a,c],[b,d]])quad(p,q,[q[0],q[1],0],[p[0],p[1],0],side);
      });
    }
    // Warm pools along the pit wall, cool grazing light elsewhere. All scenery
    // is schematic. The centreline is unchanged; widths enlarged for readability.
    const lamps=[], instances=[];
    function onRoute(i,offset=0){
      const [x,y]=line[(i+count)%count],[u,v]=line[(i+1+count)%count],a=Math.atan2(v-y,u-x);
      return [x+offset*Math.sin(a),y-offset*Math.cos(a),a];
    }
    function strip(x,y,X,Y,z,w,h,color){
      block((x+X)/2,(y+Y)/2,z,Math.hypot(X-x,Y-y),w,h,color,Math.atan2(Y-y,X-x));
    }
    const island=[[-277,26],[-219,-53],[-96,-122],[0,-142],[67,-120],[260,34],[274,78],[247,143],[121,139],[-207,106],[-267,78]];
    slab(island,-26,10,0x243450,0x213553);
    slab(island,-16,1.8,0x9fdfff,0x57b9ff);
    slab(island,-14.2,14.2,0x16243c,0x314866);
    const quay=[[-183,26],[-151,-9],[-124,-9],[-115,21],[-51,38],[-46,67],[-67,99],[-177,91],[-207,74]];
    slab(quay,.12,0,0x007799);
    slab([[-177,33],[-151,-4],[-131,-4],[-120,25],[-57,43],[-55,66],[-72,91],[-172,86],[-196,71]],.2,0,0x004763);
    quay.forEach(([x,y],i)=>{
      const [u,v]=quay[(i+1)%quay.length];
      strip(x,y,u,v,.3,3,1.2,0x667089);strip(x,y,u,v,1.51,.85,.2,0xffd5a5);
    });
    let seed=947;
    function noise(){seed=(seed*16807)%2147483647;return seed/2147483647}
    for(let i=0;i<110;i++){
      const x=-171+noise()*100,y=39+noise()*44;
      block(x,y,.23,1+noise()*7,.4+noise()*.55,0,i%5?0x0d738c:0x50acb2,.08);
    }
    for(let i=0;i<8;i++){
      const x=-166+i*13;
      block(x,63,.35,1.7,30,.8,0xc3ac91,.13);
      for(let j=0;j<2;j++){
        if((j+2*i)%5===0)continue;
        const y=54+j*14, d=8+noise()*5;

        add('Boat',x+5,y,.5,.13);
      }
    }
    block(-123,78,1,117,3,1.2,0xeed4b4,.06);
    // Harbour promenade and small pavilion canopies
    function palm(x,y){
      const h=7+noise()*5;
      block(x,y,.2,1.2,1.2,h,0x9a7351);
      for(let m=0;m<7;m++){
        const t=m*6.28/7,dx=Math.sin(t),dy=Math.cos(t);
        tri([x,y,h+2],[x+dx*6,y+dy*6,h-1],[x+dx*3+dy*1.9,y+dy*3-dx*1.9,h+1],m%2?0x48a794:0x23756b);
      }
    }
    for(let i=0;i<10;i++)palm(-181+i*14,94+i*.8);
    for(let i=0;i<6;i++)palm(50+i*15,112+1.5*i);
    for(let i=0;i<7;i++)palm(-113+i*13,-103-i*1.8);
    
    function add(id,x,y,z,t=0,h=1){instances.push([id,x,y,z,t,h])}
    function stand(x,y,a,n,tall){
      for(let j=0;j<n;j++){
        const u=(j-(n-1)/2)*12;
        add(j%3===0?'Coral':'Azure',x+u*Math.cos(a),y+u*Math.sin(a),.22,a,tall?1:.76);
      }
    }
    stand(-41,3,-1.365,7,true);
    stand(96,30,.65,6,false);
    stand(-177,-50,-.59,6,true);
    stand(148,109,3.43,6,false);
    // Runoff aprons, service paths and blue lane markings.
    for(const [x,y,a,l] of [[-219,32,-.8,55],[222,91,.38,45],[-20,-106,-.2,38],[21,91,.1,65],[-93,5,.24,42]]){
      block(x,y,.24,l,24,.13,0x087698,a);
      for(let j=0;j<7;j++){
        const d=(j-3)*l/8;
        block(x+Math.cos(a)*d,y+Math.sin(a)*d,.41,2,21,0,0x58b2bf,a+.18);
      }
    }
    for(const [x,y,u,v] of [[-218,-34,-85,-115],[-85,-115,-12,-128],[45,-100,236,48],[245,119,35,102],[-170,99,75,120],[12,-42,182,89],[-50,33,-144,-7]]){
      strip(x,y,u,v,.48,5,0,0x344c64);
      strip(x,y,u,v,.5,.75,0,0x7d8c99);
    }

    for(let j=0;j<9;j++)add('Pit',28-j*1.95,-41+9.3*j,.55,1.778);
    for(let j=0;j<8;j++)add('Pavilion',-157+12*j,88+.7*j,.3,.06);
    add('Control',55,45,.45,.4);
    const pit=[[6,-57],[15,-37],[-3,51],[-20,71]];
    for(let i=1;i<pit.length;i++){
      strip(...pit[i-1],...pit[i],1,8,1,0xe2f7ff);
      strip(...pit[i-1],...pit[i],2.1,6,0,0x1c4866);
      strip(...pit[i-1],...pit[i],2.2,.9,0,0xf9ae4a);
    }
    ribbon(11,1,0x137789);ribbon(8.7,2,0x0b1628,0x172b47);
    ribbon(7.6,3,i=>i<130?0xff8052:i<325?0x69daff:0x40e1ca,0x0885ab);
    ribbon(6.5,3.16,0x121e32);
    ribbon(5.5,3.31,i=>Math.floor(i/2)%2?0xee3d31:0xfff0dc);
    ribbon(4.4,3.46,0xfff8d7);ribbon(3.65,3.58,0x354356);
    ribbon(2.1,3.63,0x414d5d);
    for(let j=0;j<count;j+=3){
      const [x,y,a]=onRoute(j,9.3);
      block(x,y,1.05,5,.65,1.15,0x82c4d2,a);
    }
    for(let i=0;i<13;i++){
      const [x,y,a]=onRoute(-i-1,i%2?2:-2);
      block(x,y,3.72,1.1,3,.12,0xf6f0dc,a);
    }
    for(let j=0;j<6;j++)for(let i=0;i<2;i++){
      block(-9+j*2,-18+i*2,3.86,2,2,.2,(i+j)%2?0x141b27:0xffffff);
    }
    for(let i=9;i<count;i+=16){
      const [X,Y,a]=onRoute(i,12);
      const h=i%3?16:21;

      add('Mast',X,Y,0,a,h/18);
      if(i%32===9)lamps.push([X,Y,h+2.9]);
    }
    for(const x of [-14,6])block(x,-18,0,1.7,2,14,0xb2c2d5);
    block(-4,-18,14,22,3,4,0xff593f);
    for(let i=0;i<5;i++)block(-8+i*2,-16,15,1.3,1.3,1.5,0xfff9d9);

    // Seven small mesh templates exported from Blender, quantized to 0.01 units.
    const templates={"Coral":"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","Azure":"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","Pit":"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","Mast":"BFJpeGj/5v8BAGj/GgABAKj/GgClBqj/5v+lBgRjgJJo/xoAAQCc/xoA///c/xoAowao/xoApQYEdZasnP8aAP//nP/m////3P/m/6MG3P8aAKMGBIetxpz/5v///2j/5v8BAKj/5v+lBtz/5v+jBgSMk5m//xUACAXh/xUAIAXM/hUAsAaq/hUAmAYEq7O64f8VACAF4f/r/yAFzP7r/7AGzP4VALAGBMnT2+H/6/8gBb//6/8IBar+6/+YBsz+6/+wBgTo8/y//+v/CAW//xUACAWq/hUAmAaq/uv/mAYEUml4ZADm////ZAAaAP//JAAaAKMGJADm/6MGBGOAkmQAGgD//5gAGgABAFgAGgClBiQAGgCjBgR1lqyYABoAAQCYAOb/AQBYAOb/pQZYABoApQYEh63GmADm/wEAZADm////JADm/6MGWADm/6UGBIyTmUEA6/8IBR8A6/8gBTQB6/+wBlYB6/+YBgSrs7ofAOv/IAUfABUAIAU0ARUAsAY0Aev/sAYEydPbHwAVACAFQQAVAAgFVgEVAJgGNAEVALAGBOjz/EEAFQAIBUEA6/8IBVYB6/+YBlYBFQCYBgQkMUNYAA8A+P9wAA8ACACo/w8ANAGQ/w8AJAEELDxRcAAPAAgAcADx/wgAqP/x/zQBqP8PADQBBDRHX3AA8f8IAFgA8f/4/5D/8f8kAaj/8f80AQQ7UW5YAPH/+P9YAA8A+P+Q/w8AJAGQ//H/JAEEJDFDqP/x/yQBkP/x/zQBWADx/2ACcADx/1ACBCw8UZD/8f80AZD/DwA0AVgADwBgAlgA8f9gAgQ0R1+Q/w8ANAGo/w8AJAFwAA8AUAJYAA8AYAIEO1FuqP8PACQBqP/x/yQBcADx/1ACcAAPAFACBCQxQ1gADwBQAnAADwBgAqj/DwCMA5D/DwB8AwQsPFFwAA8AYAJwAPH/YAKo//H/jAOo/w8AjAMENEdfcADx/2ACWADx/1ACkP/x/3wDqP/x/4wDBDtRblgA8f9QAlgADwBQApD/DwB8A5D/8f98AwQkMUOo//H/fAOQ//H/jANYAPH/uARwAPH/qAQELDxRkP/x/4wDkP8PAIwDWAAPALgEWADx/7gEBDRHX5D/DwCMA6j/DwB8A3AADwCoBFgADwC4BAQ7UW6o/w8AfAOo//H/fANwAPH/qARwAA8AqAQEFytFif5+/98HdwF+/98HdwGCAN8Hif6CAN8HBAwWI4n+fv/fB4n+fv+kBncBfv+kBncBfv/fBwQPHC13AX7/3wd3AX7/pAZ3AYIApAZ3AYIA3wcEEyM5dwGCAN8HdwGCAKQGif6CAKQGif6CAN8HBA4ZKYn+ggDfB4n+ggCkBon+fv+kBon+fv/fBwT/8M6p/pf/Cgg7/5f/Cgg7/2kACgip/mkACggEgnppqf6X/woIqf6X/+IHO/+X/+IHO/+X/woIBKachjv/l/8KCDv/l//iBzv/aQDiBzv/aQAKCATRxak7/2kACgg7/2kA4gep/mkA4gep/mkACggElo56qf5pAAoIqf5pAOIHqf6X/+IHqf6X/woIBOr1/6z+dQC2Bzj/dQC2Bzj/kwC2B6z+kwC2BwR3fYKs/nUAtges/nUAzAY4/3UAzAY4/3UAtgcEmJ+mOP91ALYHOP91AMwGOP+TAMwGOP+TALYHBMDJ0Tj/kwC2Bzj/kwDMBqz+kwDMBqz+kwC2BwSKkZas/pMAtges/pMAzAas/nUAzAas/nUAtgcE//DOXf+X/woI7/+X/woI7/9pAAoIXf9pAAoIBIJ6aV3/l/8KCF3/l//iB+//l//iB+//l/8KCASmnIbv/5f/Cgjv/5f/4gfv/2kA4gfv/2kACggE0cWp7/9pAAoI7/9pAOIHXf9pAOIHXf9pAAoIBJaOel3/aQAKCF3/aQDiB13/l//iB13/l/8KCATq9f9g/3UAtgfs/3UAtgfs/5MAtgdg/5MAtgcEd32CYP91ALYHYP91AMwG7P91AMwG7P91ALYHBJifpuz/dQC2B+z/dQDMBuz/kwDMBuz/kwC2BwTAydHs/5MAtgfs/5MAzAZg/5MAzAZg/5MAtgcEipGWYP+TALYHYP+TAMwGYP91AMwGYP91ALYHBP/wzhEAl/8KCKMAl/8KCKMAaQAKCBEAaQAKCASCemkRAJf/CggRAJf/4gejAJf/4gejAJf/CggEppyGowCX/woIowCX/+IHowBpAOIHowBpAAoIBNHFqaMAaQAKCKMAaQDiBxEAaQDiBxEAaQAKCASWjnoRAGkACggRAGkA4gcRAJf/4gcRAJf/CggE6vX/FAB1ALYHoAB1ALYHoACTALYHFACTALYHBHd9ghQAdQC2BxQAdQDMBqAAdQDMBqAAdQC2BwSYn6agAHUAtgegAHUAzAagAJMAzAagAJMAtgcEwMnRoACTALYHoACTAMwGFACTAMwGFACTALYHBIqRlhQAkwC2BxQAkwDMBhQAdQDMBhQAdQC2BwT/8M7FAJf/CghXAZf/CghXAWkACgjFAGkACggEgnppxQCX/woIxQCX/+IHVwGX/+IHVwGX/woIBKachlcBl/8KCFcBl//iB1cBaQDiB1cBaQAKCATRxalXAWkACghXAWkA4gfFAGkA4gfFAGkACggElo56xQBpAAoIxQBpAOIHxQCX/+IHxQCX/woIBOr1/8gAdQC2B1QBdQC2B1QBkwC2B8gAkwC2BwR3fYLIAHUAtgfIAHUAzAZUAXUAzAZUAXUAtgcEmJ+mVAF1ALYHVAF1AMwGVAGTAMwGVAGTALYHBMDJ0VQBkwC2B1QBkwDMBsgAkwDMBsgAkwC2BwSKkZbIAJMAtgfIAJMAzAbIAHUAzAbIAHUAtgc=","Pavilion":"BFynsj7+1P5oAcIB1P5oAcIBLAFoAT7+LAFoAQQvVVs+/tT+aAE+/tT+AADCAdT+AADCAdT+aAEEPG10wgHU/mgBwgHU/gAAwgEsAQAAwgEsAWgBBEuJksIBLAFoAcIBLAEAAD7+LAEAAD7+LAFoAQQ2Y2k+/iwBaAE+/iwBAAA+/tT+AAA+/tT+aAEE//DODP5w/pAB9AFw/pAByAAAALwCOP8AALwCA7tlOwz+cP6QAQz+kAGQATj/AAC8AgT/rFUM/pABkAH0AZABkAHIAAAAvAI4/wAAvAIDu2U79AFw/pAB9AGQAZAByAAAALwC","Boat":"BOr1/+j+9AFaABgB9AFaABgB1P5aAOj+1P5aAAPq9f/o/tT+WgAYAdT+WgAAAET9WgAER2mIOP/e/iMByADe/iMByAA2ASMBOP82ASMBBCQ2RTj/3v4jATj/3v5bAMgA3v5bAMgA3v4jAQQuRFjIAN7+IwHIAN7+WwDIADYBWwDIADYBIwEEOlZwyAA2ASMByAA2AVsAOP82AVsAOP82ASMBBCo+UDj/NgEjATj/NgFbADj/3v5bADj/3v4jAQTq9f9M/5z/wgG0AJz/wgG0ACwBwgFM/ywBwgEEd32CTP+c/8IBTP+c/ywBtACc/ywBtACc/8IBBJifprQAnP/CAbQAnP8sAbQALAEsAbQALAHCAQTAydG0ACwBwgG0ACwBLAFM/ywBLAFM/ywBwgEEipGWTP8sAcIBTP8sASwBTP+c/ywBTP+c/8IBBOr1/+7/UAAgAxIAUAAgAxIAeAAgA+7/eAAgAwR3fYLu/1AAIAPu/1AAwgESAFAAwgESAFAAIAMEmJ+mEgBQACADEgBQAMIBEgB4AMIBEgB4ACADBMDJ0RIAeAAgAxIAeADCAe7/eADCAe7/eAAgAwSKkZbu/3gAIAPu/3gAwgHu/1AAwgHu/1AAIAM=","Control":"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"};
    const assets={};
    for(const [id,payload] of Object.entries(templates)){
      const data=new DataView(Uint8Array.from(atob(payload),c=>c.charCodeAt(0)).buffer);
      const faces=assets[id]=[];
      let pos=0;
      while(pos<data.byteLength){
        const n=data.getUint8(pos),color=data.getUint32(pos)&0xffffff;
        pos+=4;
        const points=[];
        for(let i=0;i<n;i++,pos+=6)points.push([0,2,4].map(d=>data.getInt16(pos+d,true)*.01));
        faces.push([color,points]);
      }
    }
    for(const [id,x,y,z,t,h] of instances){
      const c=Math.cos(t),s=Math.sin(t);
      for(const [color,points] of assets[id]){
        const [a,b,d,e]=points.map(([u,v,w])=>[x+u*c-v*s,y+u*s+v*c,z+w*h]);
        tri(a,b,d,color);
        if(e)tri(a,d,e,color);
      }
    }

    const program=gl.createProgram();
    function shader(type,src){
      const sh=gl.createShader(type);
      gl.shaderSource(sh,src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error('Shader');
      gl.attachShader(program,sh);gl.deleteShader(sh);
    }
    shader(gl.VERTEX_SHADER,`
      attribute vec3 pos,col;
      uniform vec2 rotation; uniform float zoom; uniform vec2 pivot; varying vec3 world;
      varying vec3 ink;
      void main(){
        float x=dot(pos.xy,vec2(rotation.x,-rotation.y));
        float y=dot(pos.xy,rotation.yx);
        float z=pos.z;
        world=pos;gl_Position=vec4((x-pivot.x)*zoom/298.,(-y*.745+z*.667+pivot.y)*zoom/163.,-(y*.667+z*.745)/380.,1.);
        ink=col*(.92+.08*cos(x*.02)+.10*smoothstep(-100.,80.,y))
            + vec3(.02,.05,.09)*(1.-smoothstep(-170.,80.,y));
      }`);

    // Local light in world coordinates, not fixed to the screen.
    shader(gl.FRAGMENT_SHADER,`precision mediump float;
    varying vec3 ink,world;
    uniform vec3 lamp[16];
    void main(){
      vec3 light=vec3(0.);
      for(int i=0;i<16;i++){
        vec2 d=(world.xy-lamp[i].xy)*.037;
        float falloff=max(0.,1.-dot(d,d));
        light+=falloff*falloff*vec3(.13,.21,.27);
      }
      vec2 harbour=(world.xy-vec2(-122.,58.))*vec2(.014,.028);
      light+=vec3(.0,.17,.19)*max(0.,1.-dot(harbour,harbour));
      vec2 wall=(world.xy-vec2(12.,0.))*vec2(.036,.015);
      light+=vec3(.21,.105,.04)*max(0.,1.-dot(wall,wall));
      float grain=fract(sin(dot(mod(world.xy,32.),vec2(1.63,2.19)))*89.);
      float intensity=world.z<4.? .038:.008;
      vec3 surface=ink+vec3((grain-.5)*intensity);
      if(world.z>.19 && world.z<.24)surface+=vec3(.00,.09,.13)*pow(abs(cos(world.y*.83+.3*sin(world.x*.25))),8.);
      gl_FragColor=vec4(surface+light*step(.0,world.z),1.);
    }`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Link');
    gl.useProgram(program);
    const data=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,data);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
    for(const [name,offset] of [['pos',0],['col',12]]){
      const location=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location,3,gl.FLOAT,false,24,offset);
    }
    const rot=gl.getUniformLocation(program,'rotation');
    const zoom=gl.getUniformLocation(program,'zoom');
    gl.uniform3fv(gl.getUniformLocation(program,'lamp[0]'),new Float32Array(lamps.flat()));
    canvas.width=1192;canvas.height=652;
    gl.viewport(0,0,canvas.width,canvas.height);gl.enable(gl.DEPTH_TEST);
    canvas.setAttribute('aria-label','Яс-Марина: повернуть стрелками, Enter для приближения, Home для сброса');
    canvas.setAttribute('role','slider');canvas.tabIndex=0;
    canvas.setAttribute('aria-valuemin','-180');canvas.setAttribute('aria-valuemax','180');
    const pivot=gl.getUniformLocation(program,'pivot');
    let center=null,overviewFit=1;
    function magnify(x=0,y=0){
      const a=angle*Math.PI/180, c=Math.cos(a),s=Math.sin(a);
      // Project onto the circuit's reference plane. Clamp to the island's extents.
      const u=x*298/overviewFit,v=y*163/(.745*overviewFit);
      center=center?null:[Math.min(236,Math.max(-236,c*u+s*v)),Math.min(106,Math.max(-106,c*v-s*u))];
      set(angle);
    }
    function draw(){
      frame=0;if(dead)return;
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const c=Math.cos(angle*Math.PI/180),s=Math.sin(angle*Math.PI/180);
      overviewFit=Math.min(1,151/Math.max(...island.map(([x,y])=>Math.abs((s*x+c*y)*.745)+17.5)));
      const fit=center?4.25:overviewFit;
      const dx=center?c*center[0]-s*center[1]:0;
      const dy=center?(s*center[0]+c*center[1])*.745-6:0;
      gl.uniform2f(pivot,dx,dy);
      stage.classList.toggle('yas-close',!!center);
      panel.querySelector('.yas-hint').textContent=center?'Нажми ещё раз, чтобы отдалить':'Нажми на участок трассы, чтобы приблизить';
      gl.uniform1f(zoom,fit);gl.uniform2f(rot,c,s);
      function project(x,y,z){
        return [50+(c*x-s*y-dx)*fit*50/298,50+((s*x+c*y)*.745-z*.667-dy)*fit*50/163];
      }
      for(const {pos,node,wire,anchor,left,top} of labels){
        const [u,v]=project(...pos);
        const tx=left+Math.max(-3,Math.min(3,(u-left)*.13));
        node.style.left=tx+'%';
        wire.setAttribute('points',tx+','+top+' '+tx+','+(top<50?12:88)+' '+u+','+v);
        anchor.style.left=u+'%';anchor.style.top=v+'%';
      }
      flares.forEach((f,i)=>{
        const [u,v]=project(...lamps[i]);
        f.style.left=u+'%';f.style.top=v+'%';
      });
      gl.drawArrays(gl.TRIANGLES,0,verts.length/6);
      canvas.setAttribute('aria-valuenow',String(angle));
    }
    function set(value){
      angle=((Math.round(value)+540)%360+360)%360-180;
      if(!frame)frame=requestAnimationFrame(draw);
    }
    let drag;
    canvas.onpointerdown=e=>{
      if(!e.isPrimary || e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);drag=[e.clientX,angle,e.pointerId,e.clientY,false];
    };
    canvas.onpointermove=e=>{
      if(!drag||drag[2]!==e.pointerId)return;
      if(Math.hypot(e.clientX-drag[0],e.clientY-drag[3])>5)drag[4]=true;
      if(drag[4])set(drag[1]+(e.clientX-drag[0])*.55);
    };
    canvas.onpointerup=e=>{
      if(drag&&drag[2]===e.pointerId&&!drag[4]){
        const r=canvas.getBoundingClientRect();
        magnify(2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1);
      }
      drag=null;
    };
    canvas.onlostpointercapture=canvas.onpointercancel=()=>{drag=null};
    canvas.onkeydown=e=>{
      if(e.key==='Home')center=null;
      if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();magnify();return}
      const key={ArrowLeft:angle-10,ArrowRight:angle+10,Home:-8,End:172}[e.key];
      if(key!==undefined){e.preventDefault();e.stopPropagation();set(key)}
    };
    panel.className='yas-scene';
    panel.innerHTML='<div class="yas-tools"><button aria-label="Повернуть влево" type="button">←</button><button type="button">Исходный ракурс</button><button aria-label="Повернуть вправо" type="button">→</button></div>';
    const stage=document.createElement('div');
    stage.className='yas-stage';panel.prepend(stage);stage.append(canvas);
    const ns='http://www.w3.org/2000/svg', guides=document.createElementNS(ns,'svg');
    guides.setAttribute('viewBox','0 0 100 100');guides.setAttribute('preserveAspectRatio','none');
    guides.setAttribute('aria-hidden','true');stage.append(guides);
    function pin(cls){
      const el=document.createElement('span');el.className=cls;stage.append(el);return el;
    }
    const flares=lamps.map(()=>pin('yas-flare'));
    const labels=[
      ['СТАРТ / ФИНИШ',[-4,-18,18],34,4],
      ['ПИТ-ЛЕЙН',[9,-7,4],78,4],
      ['ГАВАНЬ',[-121,55,4],27,96]
    ].map(([title,pos,left,top])=>{
      const node=pin('yas-tag'),anchor=pin('yas-anchor');
      node.textContent=title;node.style.top=top+'%';
      const wire=document.createElementNS(ns,'polyline');guides.append(wire);
      return {node,pos,anchor,wire,left,top};
    });
    const hint=document.createElement('span');hint.className='yas-hint';panel.append(hint);
    panel.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>{if(i===1)center=null;set(i===1?-8:angle+20*(i-1))});
    draw();
    if(gl.getError()!==gl.NO_ERROR || gl.isContextLost())throw Error('Context');
    host.append(panel);host.classList.add('yas-live');
    const observer=new MutationObserver(()=>{
      if(!host.isConnected){observer.disconnect();clean()}
    });
    const modal=document.getElementById('modalBody');
    if(modal?.contains(host))observer.observe(modal,{childList:true});
  }catch{clean()}
}

// Local preview only. Grid and fastest-lap rankings: Jolpica 2026/23, archived in tests/fixtures.
// OpenF1 session 11436 supplies team colours and independently confirms car 3 lap 36.
// No additional fetch. Each sort is a separate statistic, not a reconstruction of lap 36.
const yasArchive = [{"code": "HAD", "name": "Hadjar", "team": "Red Bull", "start": 1, "pace": 7, "time": "1:28.109", "colour": "4781D7"}, {"code": "ANT", "name": "Antonelli", "team": "Mercedes", "start": 2, "pace": 8, "time": "1:28.226", "colour": "00D7B6"}, {"code": "RUS", "name": "Russell", "team": "Mercedes", "start": 3, "pace": 3, "time": "1:27.850", "colour": "00D7B6"}, {"code": "VER", "name": "Verstappen", "team": "Red Bull", "start": 4, "pace": 1, "time": "1:27.335", "colour": "4781D7"}, {"code": "PIA", "name": "Piastri", "team": "McLaren", "start": 5, "pace": 6, "time": "1:28.070", "colour": "F47600"}, {"code": "HAM", "name": "Hamilton", "team": "Ferrari", "start": 6, "pace": 2, "time": "1:27.508", "colour": "ED1131"}, {"code": "NOR", "name": "Norris", "team": "McLaren", "start": 7, "pace": 4, "time": "1:27.949", "colour": "F47600"}, {"code": "LEC", "name": "Leclerc", "team": "Ferrari", "start": 8, "pace": 5, "time": "1:27.970", "colour": "ED1131"}, {"code": "LIN", "name": "Lindblad", "team": "RB", "start": 9, "pace": 0, "time": null, "colour": "6C98FF"}, {"code": "LAW", "name": "Lawson", "team": "RB", "start": 10, "pace": 17, "time": "1:29.659", "colour": "6C98FF"}, {"code": "GAS", "name": "Gasly", "team": "Alpine", "start": 11, "pace": 19, "time": "1:30.027", "colour": "00A1E8"}, {"code": "HUL", "name": "Hülkenberg", "team": "Audi", "start": 12, "pace": 12, "time": "1:28.816", "colour": "F50537"}, {"code": "COL", "name": "Colapinto", "team": "Alpine", "start": 13, "pace": 10, "time": "1:28.587", "colour": "00A1E8"}, {"code": "BEA", "name": "Bearman", "team": "Haas", "start": 14, "pace": 13, "time": "1:28.953", "colour": "9C9FA2"}, {"code": "SAI", "name": "Sainz", "team": "Williams", "start": 15, "pace": 15, "time": "1:29.357", "colour": "1868DB"}, {"code": "BOR", "name": "Bortoleto", "team": "Audi", "start": 16, "pace": 18, "time": "1:29.754", "colour": "F50537"}, {"code": "ALB", "name": "Albon", "team": "Williams", "start": 17, "pace": 9, "time": "1:28.532", "colour": "1868DB"}, {"code": "CAM", "name": "Camara", "team": "Haas", "start": 18, "pace": 11, "time": "1:28.799", "colour": "9C9FA2"}, {"code": "ALO", "name": "Alonso", "team": "Aston Martin", "start": 19, "pace": 14, "time": "1:29.172", "colour": "229971"}, {"code": "STR", "name": "Stroll", "team": "Aston Martin", "start": 20, "pace": 16, "time": "1:29.479", "colour": "229971"}, {"code": "BOT", "name": "Bottas", "team": "Cadillac", "start": 21, "pace": 21, "time": "1:31.568", "colour": "909090"}, {"code": "PER", "name": "Pérez", "team": "Cadillac", "start": 22, "pace": 20, "time": "1:30.157", "colour": "909090"}];
function yasPoster(){
  const track = TRACK_OUTLINES.yas_marina;
  return `<style>.yas-cover,.yas-panel{box-sizing:border-box;color:#f9f8ff;background:#0c1323;font-family:inherit;text-align:left}
.yas-cover{border-radius:14px 14px 0 0;position:relative;display:flex;align-items:center;justify-content:space-between;overflow:hidden;padding:0 4%;background:radial-gradient(ellipse at 87% 90%,#12718588,transparent 55%),radial-gradient(ellipse at 9% 85%,#9a413958,transparent 44%),linear-gradient(160deg,#121329,#1e2340 58%,#071224);min-height:148px}
.yas-cover:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,#acced312 0 1px,transparent 1px 24px),repeating-linear-gradient(90deg,#acced312 0 1px,transparent 1px 24px);mask-image:linear-gradient(90deg,transparent,#000)}
.yas-cover svg{position:relative;width:52%;height:auto;max-height:228px;margin:12px 0;overflow:visible}
.yas-line{opacity:0;animation:yas-glint 2.4s ease-out 1}
@keyframes yas-glint{0%{stroke-dashoffset:.1;opacity:0}15%,70%{opacity:1}100%{stroke-dashoffset:-.98;opacity:0}}
@media(prefers-reduced-motion:reduce){.yas-line{animation:none}}
.yas-meta{position:relative;display:grid;gap:12px;color:#c0cfdd;font-size:13px;font-variant-numeric:tabular-nums}
.yas-meta span:first-child{letter-spacing:.15em;font-weight:650;font-size:11px;color:#ffb798}
.yas-meta strong{font-size:clamp(28px,5.3vw,65px);line-height:1.04;letter-spacing:-.05em;color:white}
.yas-panel{padding:0 4% 12px;border-radius:0 0 14px 14px;margin-bottom:20px}
.yas-switch{display:flex;gap:12px;border-bottom:1px solid #283449}
.yas-panel button{cursor:pointer;background:none;font:inherit;min-height:44px;border:0;border-bottom:2px solid transparent;color:#b8c5da;padding:0 5px;font-weight:600;font-size:14px;border-radius:0}
.yas-panel button:focus-visible{outline:2px solid #ffbc9b;outline-offset:1px}
.yas-panel button:hover{color:white}
.yas-switch button[aria-pressed=true]{color:#8bf4f6;border-color:currentColor}
.yas-caption{font-size:15px;line-height:1.4;padding:12px 0;min-height:42px;box-sizing:content-box}
.yas-panel .yas-field{list-style:none;padding:0;margin:0;overflow:hidden;max-height:170px}
.yas-panel .yas-expanded{max-height:none}
.yas-field li{display:grid;grid-template-columns:37px 1fr auto;align-items:center;height:34px;margin:0;padding:0 8px;box-sizing:border-box;background:linear-gradient(90deg,color-mix(in srgb,var(--team) 16%,#0c1323),#111c30);border-left:3px solid var(--team);border-bottom:2px solid #0c1323;font-size:15px;font-variant-numeric:tabular-nums}
.yas-field span,.yas-field small{color:#bfcee2;font-size:13px}
.yas-source{display:inline-block;font-size:11px;color:#a6bad1;margin-left:12px}
@media(max-width:600px){.yas-cover{display:block;padding:14px 5% 0}.yas-meta{gap:4px}.yas-cover svg{width:96%;height:135px;margin:8px 2%}.yas-switch{justify-content:space-between;gap:0}.yas-panel button{font-size:13px;padding:0 2px}.yas-caption{font-size:14px;min-height:60px}.yas-source{display:block;margin-left:0}.yas-field li{font-size:14px;grid-template-columns:29px 1fr auto}.yas-field small{font-size:12px}}
@media(prefers-reduced-motion:reduce){#yas-story *,#yas-story *::before,#yas-story *::after,.yas-cover .yas-line{animation:none!important;transition:none!important}}
.yas-cover.yas-live{display:grid;grid-template-columns:31% 69%;padding:0 2% 0 4%;background:radial-gradient(ellipse at 70% 40%,#204661,transparent 58%),radial-gradient(ellipse at 10% 100%,#422239,transparent 50%),#0a1121}
.yas-live svg{position:absolute;visibility:hidden}
.yas-live .yas-meta strong{font-size:clamp(28px,4.5vw,53px)}
.yas-live .yas-meta:after{content:"3D  /  Окружение стилизовано";font-size:11px;color:#b1bfdb;margin-top:8px}
.yas-scene{position:relative;min-width:0}
.yas-scene canvas{width:100%;height:auto;display:block;cursor:grab;touch-action:pan-y;filter:drop-shadow(0 12px 9px #08071899)}
.yas-scene canvas:active{cursor:grabbing}
.yas-tools{display:flex;align-items:center;justify-content:center;position:relative}
.yas-tools button{border:0;background:transparent;color:#a7ddeb;font:inherit;font-size:12px;min-width:44px;min-height:44px;cursor:pointer;padding:0 6px}
.yas-tools button:not(:nth-child(2)){font-size:20px}
.yas-tools button:hover{color:white;background:#7ccfff22}
.yas-scene :focus-visible{outline:2px solid #ffe0af;outline-offset:-3px}
@media(max-width:750px){
.yas-cover.yas-live{display:block;padding:14px 0 0}.yas-live .yas-meta{padding:0 5%}
.yas-live .yas-meta:after{margin-top:0}.yas-live .yas-meta strong{font-size:30px}
}
.yas-cover.yas-live{background:radial-gradient(ellipse at 68% 47%,#153652,transparent 58%),radial-gradient(ellipse at 5% 100%,#34203d,transparent 48%),#070d1d}
.yas-stage{position:relative;margin:10px 0 0;isolation:isolate}
.yas-stage svg{visibility:visible!important;position:absolute;inset:0;width:100%;height:100%;max-height:none;pointer-events:none;margin:0;overflow:visible}
.yas-stage polyline{fill:none;stroke:#eaffff99;stroke-width:1;vector-effect:non-scaling-stroke}
.yas-stage span{display:block;position:absolute;pointer-events:none;transform:translate(-50%,-50%);user-select:none}
.yas-stage .yas-tag{color:#d8f6ff;background:#0a1525ed;border:1px solid #6da0bd66;border-radius:4px;padding:3px 6px;font:600 10px/1.2 system-ui,sans-serif;letter-spacing:.08em;white-space:nowrap;z-index:2}
.yas-stage .yas-anchor{width:5px;height:5px;background:white;border-radius:50%;box-shadow:0 0 5px #fff}
.yas-stage .yas-flare{width:5%;aspect-ratio:1;border-radius:50%;background:radial-gradient(#fff 0%,#fffbddcc 6%,#b4e6ff5e 19%,transparent 65%);mix-blend-mode:screen}
.yas-tools{margin:5px 0 2px;gap:6px}
.yas-tools button:not(:nth-child(2)){border:1px solid #42627c;border-radius:50%;background:#10233a;color:#ecfeff}
@media(max-width:750px){.yas-stage .yas-tag{font-size:9px;letter-spacing:.05em;padding:3px 5px}.yas-stage{margin-top:16px}.yas-tools{margin:10px 0}.yas-live .yas-meta{gap:4px}}
.yas-cover .yas-photo{position:absolute;left:0;top:0;width:38%;height:100%;object-fit:cover;object-position:center 24%;filter:grayscale(1) contrast(1.07);opacity:.135;mix-blend-mode:screen;pointer-events:none;mask-image:linear-gradient(to right,#000 40%,transparent 100%)}
.yas-credit{font-size:11px;line-height:1.55;color:#a6bad1}.yas-credit a{color:inherit;text-decoration:underline}
@media(max-width:750px){.yas-cover .yas-photo{width:53%;height:166px;left:auto;right:0;object-position:center 32%;opacity:.18;mask-image:radial-gradient(ellipse at 60% 30%,#000 29%,transparent 74%)}}

.yas-stage{overflow:hidden;border-radius:8px}
.yas-stage.yas-close{background:#12233e}
.yas-stage.yas-close .yas-tag,.yas-stage.yas-close .yas-anchor,.yas-stage.yas-close svg{display:none}
.yas-stage.yas-close .yas-flare{width:9%;opacity:.68}
.yas-hint{display:block;color:#a6bad1;text-align:center;font-size:11px;line-height:1.35;padding:3px 4px 12px}
.yas-live .yas-meta:after{content:"3D  /  Окружение стилизовано"}
@media(max-width:750px){.yas-stage{margin-top:8px;padding:0}.yas-stage .yas-tag{padding:1px 5px}.yas-tools{margin:4px 0}.yas-stage .yas-tag{line-height:1}.yas-stage{overflow:visible}.yas-stage.yas-close{overflow:hidden}}
</style>
    <div class="yas-cover">
      <div class="yas-meta"><span>YAS MARINA &nbsp; / &nbsp; 2026</span><strong>Абу-Даби</strong><span>5,281 км &nbsp; · &nbsp; 16 поворотов</span></div>
      <svg role="img" aria-label="Контур Яс-Марины по телеметрии OpenF1" viewBox="-36 78 532 286"><g transform="rotate(110 250 246)">
        <defs>
          <linearGradient id="yas-ink" x2="95%" y2="65%"><stop stop-color="#ffac84"/><stop offset=".46" stop-color="#fff5ec"/><stop offset="1" stop-color="#76faff"/></linearGradient>
          <path id="yas-lap" d="${track.path}" pathLength="1"/>
        </defs>
        <g fill="none" stroke-linejoin="round" stroke-linecap="round">
          <use href="#yas-lap" stroke="#55f2ff" opacity=".16" stroke-width="31"/>
          <use href="#yas-lap" stroke="#060d21" stroke-width="22"/>
          <use href="#yas-lap" stroke="url(#yas-ink)" stroke-width="11"/>
          <use href="#yas-lap" class="yas-line" stroke="white" stroke-width="15" stroke-dasharray=".1 .9"/>
        </g>
        <circle cx="218" cy="283" r="13" stroke="white" stroke-width="5" fill="#ff6554"/>
      </g></svg>
    </div>`;
}
function yasMount(rows, fallback=false) {
  const box = document.getElementById('yas-story');
  if (!box) return;
  box.innerHTML = yasPoster(); yasModel(box.querySelector('.yas-cover'));
  const field = rows.map(r => {
    const code = r.Driver?.code;
    const a = yasArchive.find(x => x.code === code);
    if (!a || (!r.position && r.status!=="DNF") || (!fallback && Number(r.grid) !== a.start)) return null;
    return {...a, finish:Number(r.position), retired:['Retired','DNF','DSQ','DNS'].includes(r.status)};
  });
  if (field.length !== 22 || field.some(x => !x) ||
      new Set(field.map(x => x.code)).size !== 22 ||
      field.some(x => !Number.isInteger(x.finish)|| (x.finish<1 && !x.retired) || x.finish>22) ||
      new Set(field.map(x => x.finish).filter(Boolean)).size !== field.filter(x => x.finish).length || field.filter(x=>x.finish).length < 3) return;
  const fast = fallback || rows.some(r => r.Driver.code==='VER' && Number(r.FastestLap?.rank)===1 &&
    Number(r.FastestLap.lap)===36 && r.FastestLap.Time?.time==='1:27.335');
  const frames = [['start','Старт'], ...(fast ? [['pace','Быстрый круг']] : []), ['finish','Финиш']];
  box.insertAdjacentHTML('beforeend', `<div class="yas-panel">
    <div class="yas-switch" role="group" aria-label="Кадры гонки">${frames.map(([key,label]) =>
      `<button type="button" data-yas="${key}">${label}</button>`).join('')}</div>
    <div class="yas-caption" aria-live="polite"></div>
    <ol class="yas-field" aria-label="Пилоты"></ol>
    <button class="yas-all" type="button" aria-expanded="false">Все 22 пилота</button>
    <div class="yas-source">Старт${fast?' и темп':''}: Jolpica · Финиш: ${fallback?'OpenF1':'Jolpica'}</div>
    </div>`);
  const list = box.querySelector('ol'), expand = box.querySelector('.yas-all');
  let key = 'start', all = false;
  const lanes = new Map(field.map(x => [x.code, document.createElement('li')]));
  function paint(next) {
    key = next;
    const order = field.slice().sort((x,y) => (x[key] || 99) - (y[key] || 99));
    const leader = order[0], gain = leader.start-1;
    // No image, image URL, credit link or accessible name is inserted until
    // the reader has selected Finish and the actual classification agrees.
    const cover=box.querySelector('.yas-cover');
    cover.querySelector('.yas-photo')?.remove();
    box.querySelector('.yas-credit')?.remove();
    if(key==='finish' && leader.code==='VER' && leader.finish===1 && !leader.retired &&
       rows.some(r=>r.Driver?.code==='VER' && Number(r.position)===1 &&
       String(r.Driver?.familyName || '').toUpperCase()==='VERSTAPPEN' &&
       ['Finished','Финиш'].includes(r.status))){
      const image=document.createElement('img');
      image.className='yas-photo';image.alt='';image.setAttribute('aria-hidden','true');
      image.src='data:image/jpeg;base64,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';
      cover.prepend(image);
      const note=document.createElement('div');
      note.className='yas-credit';
      note.innerHTML='<a href="https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport,_Formel_1,_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3757_by_Stepro_(Max_Verstappen).jpg" target="_blank" rel="noopener noreferrer">Фото: Steffen Prößdorf</a> · кадрирование Minerva97, тонировка · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>';
      box.querySelector('.yas-panel').append(note);
    }
    const caption = key==='start' ? 'Стартовая решётка. Первый ряд: '+leader.name+' и '+order[1].name+'.'
      : key==='pace' ? 'На 36-м круге Ферстаппен показал 1:27.335. Ниже пилоты по лучшему времени, не по позиции на трассе.'
      : 'Победил '+leader.name+(gain?' со стартовой позиции №'+leader.start:' с поула')+'. Вторая и третья позиции: '+order[1].name+' и '+order[2].name+'.';
    box.querySelector('.yas-caption').textContent = caption;
    box.querySelectorAll('[data-yas]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.yas===key)));
    const prev = new Map([...list.children].map(el=>[el,el.getBoundingClientRect().top]));
    const targets = order.map(x => {
      const row = lanes.get(x.code);
      row.getAnimations().forEach(a=>a.cancel());
      const delta = x.start-x.finish;
      const label = key==='start' ? x.team : key==='pace' ? x.time || 'Нет времени' :
        x.retired ? 'Сход' : delta>0 ? '↑ '+delta : delta<0 ? '↓ '+(-delta) : '—';
      row.style.setProperty('--team', '#'+x.colour);
      row.innerHTML = `<span>${x[key] ? String(x[key]).padStart(2,'0') : '—'}</span><b>${esc(x.name)}</b><small>${esc(label)}</small>`;
      return row;
    });
    list.replaceChildren(...targets);
    list.classList.toggle('yas-expanded',all);
    targets.forEach((row,i)=>row.setAttribute('aria-hidden',String(!all && i>=5)));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && prev.size && list.offsetHeight) {
      const offsets=targets.map(el=>prev.get(el)-el.getBoundingClientRect().top);
      targets.forEach((el,i)=>{
        const dy=offsets[i];
        if (dy && (all || i<5 || i+dy/34<5)) el.animate(
          [{transform:'translateY('+dy+'px)',opacity:.46},{transform:'translateY(0)',opacity:1}],
          {duration:520,easing:'cubic-bezier(.22,.75,.22,1)'});
      });
    }
  }
  box.querySelectorAll('[data-yas]').forEach(b=>b.onclick=()=>paint(b.dataset.yas));
  expand.onclick=()=>{
    all=!all;
    expand.setAttribute('aria-expanded',String(all));
    expand.textContent=all?'Свернуть до пяти':'Все 22 пилота';
    paint(key);
    if (!all) box.scrollIntoView({block:'nearest'});
  };
  paint(key);
}

async function loadRaceDetails(round, targetSeason, winSeq, initialRace, yasRevealed = false) {
  const yasTest = Number(targetSeason) === 2026 && Number(round) === 23;
  const yasSlot = yasTest ? '<section id="yas-story" aria-label="Гонка в кадрах"></section>' : '';
  if (yasTest && WinSeq.n === winSeq && safeStorage.get('f1tl:spoilerFree') === '1' && !Watch.has('2026-23') && !yasRevealed) {
    openModal('<h2>Гран-при Абу-Даби</h2>', yasPoster() +
      '<div class="yas-panel"><button type="button" id="yas-reveal">Показать ход гонки и результаты</button></div>');
    $('#yas-reveal').onclick = () => {
      if (WinSeq.n !== winSeq) return;
      $('#yas-reveal').disabled = true;
      loadRaceDetails(round, targetSeason, winSeq, initialRace, true);
    };
    return;
  }

  if (WinSeq.n !== winSeq) return;
  await SnapshotStore.ensure(`${targetSeason}.json`);
  if (WinSeq.n !== winSeq) return;
  const memKey = `${targetSeason}::${round}`;
  const cachedRace = _raceDetailsMemCache.get(memKey);
  // сохранённые ответы из IndexedDB читаем все сразу, а не по очереди (на слабом телефоне каждое чтение заметно)
  const idbCache = {};
  const idbGet = p => (idbCache[p] = idbCache[p] || ((typeof f1IdbStore !== 'undefined' && f1IdbStore.get) ? Promise.resolve(f1IdbStore.get(p)).catch(() => null) : Promise.resolve(null)));
  [`${targetSeason}.json`, `${targetSeason}/${round}/results.json`, `${targetSeason}/${round}/qualifying.json?limit=100`, `${targetSeason}/${round}/qualifying.json`,
   `${targetSeason}/${round}/pitstops.json?limit=100`, `${targetSeason}/${round}/pitstops.json`].forEach(idbGet);

  try {
    let race = initialRace || null;
    let rRes = null;
    let qRes = null;
    let pRes = null;

    if (cachedRace) {
      ({ race, rRes, qRes, pRes } = cachedRace);
    }

    if (!race) {
      const cachedSeason = readCache(`${targetSeason}.json`, { allowStale: true });
      if (cachedSeason?.data) {
        const races = readRaces(cachedSeason.data);
        race = races.find(x => String(x.round) === String(round));
      }
    }
    if (!race) {
      const snapSeason = readSnapshot(`${targetSeason}.json`);
      if (snapSeason?.data) {
        const races = readRaces(snapSeason.data);
        race = races.find(x => String(x.round) === String(round));
      }
    }
    if (!race && typeof f1IdbStore !== 'undefined' && f1IdbStore.get) {
      try {
        const idbSeason = await idbGet(`${targetSeason}.json`);
        if (idbSeason?.data) {
          const races = readRaces(idbSeason.data);
          race = races.find(x => String(x.round) === String(round));
        }
      } catch {}
    }

    if (!rRes) {
      rRes = readCache(`${targetSeason}/${round}/results.json`, { allowStale: true });
      if (!rRes && typeof f1IdbStore !== 'undefined' && f1IdbStore.get) {
        try {
          rRes = await idbGet(`${targetSeason}/${round}/results.json`);
        } catch {}
      }
      if (!rRes) {
        rRes = readSnapshot(`${targetSeason}/${round}/results.json`);
      }
    }
    if (!qRes) {
      qRes = readCache(`${targetSeason}/${round}/qualifying.json?limit=100`, { allowStale: true }) ||
             readCache(`${targetSeason}/${round}/qualifying.json`, { allowStale: true });
      if (!qRes && typeof f1IdbStore !== 'undefined' && f1IdbStore.get) {
        try {
          qRes = await idbGet(`${targetSeason}/${round}/qualifying.json?limit=100`) ||
                 await idbGet(`${targetSeason}/${round}/qualifying.json`);
        } catch {}
      }
      if (!qRes) {
        qRes = readSnapshot(`${targetSeason}/${round}/qualifying.json?limit=100`) ||
               readSnapshot(`${targetSeason}/${round}/qualifying.json`);
      }
    }
    if (!pRes) {
      pRes = readCache(`${targetSeason}/${round}/pitstops.json?limit=100`, { allowStale: true }) ||
             readCache(`${targetSeason}/${round}/pitstops.json`, { allowStale: true });
      if (!pRes && typeof f1IdbStore !== 'undefined' && f1IdbStore.get) {
        try {
          pRes = await idbGet(`${targetSeason}/${round}/pitstops.json?limit=100`) ||
                 await idbGet(`${targetSeason}/${round}/pitstops.json`);
        } catch {}
      }
      if (!pRes) {
        pRes = readSnapshot(`${targetSeason}/${round}/pitstops.json?limit=100`) ||
               readSnapshot(`${targetSeason}/${round}/pitstops.json`);
      }
    }

    if (WinSeq.n !== winSeq) return;
    let hasKnownResults = Boolean(rRes?.data && readRaces(rRes.data)[0]?.Results?.length);
    const isPastSeason = targetSeason < 2025;
    const isFutureSeason = !hasKnownResults && Boolean(race) && !isRaceCompleted({ ...race, season: targetSeason });

    const fetchJobs = [];
    if (!hasKnownResults && !isFutureSeason) {
      fetchJobs.push(request(`${targetSeason}/${round}/results.json`, {
        priority: true, signal: window._modalAbortController?.signal
      }).then(v => { rRes = v; }).catch(() => {}));
      if (!qRes) {
        fetchJobs.push(request(`${targetSeason}/${round}/qualifying.json?limit=100`, { priority: true }).then(v => { qRes = v; }).catch(() => {}));
      }
      if (!pRes && targetSeason >= 2011) {
        fetchJobs.push(request(`${targetSeason}/${round}/pitstops.json?limit=100`, { priority: false }).then(v => { pRes = v; }).catch(() => {}));
      }
      if (!race) {
        fetchJobs.push(request(`${targetSeason}/${round}.json`, { priority: true }).then(v => {
          if (v?.data) {
            const races = readRaces(v.data);
            race = races.find(x => String(x.round) === String(round)) || races[0];
          }
        }).catch(() => {}));
      }
    } else if (hasKnownResults) {
      if (!qRes) {
        fetchJobs.push(request(`${targetSeason}/${round}/qualifying.json?limit=100`, { priority: true }).then(v => { qRes = v; }).catch(() => {}));
      }
      if (!pRes && targetSeason >= 2011) {
        fetchJobs.push(request(`${targetSeason}/${round}/pitstops.json?limit=100`, { priority: false }).then(v => { pRes = v; }).catch(() => {}));
      }
    }

    if (fetchJobs.length > 0 && !isFutureSeason) {
      if (hasKnownResults) {
        // результаты гонки уже есть: квалификацию и пит-стопы ждём не дольше 600 мс, окно открывается с тем, что есть,
        // а опоздавшие данные сети перерисуют его (если это окно ещё открыто)
        const all = Promise.allSettled(fetchJobs);
        const previousQual = qRes, previousPits = pRes;
        const inTime = !cachedRace && await Promise.race([all.then(() => true), new Promise(r => setTimeout(() => r(false), 600))]);
        if (!inTime) all.then(() => {
          if (WinSeq.n !== winSeq || !$('#modal')?.classList.contains('open') || (qRes === previousQual && pRes === previousPits)) return;
          _raceDetailsMemCache.set(memKey, { rRes, qRes, pRes, race });
          loadRaceDetails(round, targetSeason, winSeq, race, yasRevealed);
        });
      } else {
        await Promise.allSettled(fetchJobs);
        if (WinSeq.n !== winSeq) return;   // пока ждали сеть, окно закрыли или открыли другое
      }
    }

    hasKnownResults = Boolean(rRes?.data && readRaces(rRes.data)[0]?.Results?.length);

    if (!race && rRes?.data) {
      race = readRaces(rRes.data)[0];
    }
    if (!race && qRes?.data) {
      race = readRaces(qRes.data)[0];
    }
    if (!race && !isFutureSeason) {
      try {
        const schedRes = await request(`${targetSeason}/${round}.json`, { priority: true });
        if (schedRes?.data) {
          const races = readRaces(schedRes.data);
          race = races.find(x => String(x.round) === String(round)) || races[0];
        }
      } catch (e) {
        console.warn('Schedule fetch notice:', e);
      }
    }

    if (WinSeq.n !== winSeq) return;
    if (!race && typeof HISTORICAL_STAGES !== 'undefined' && HISTORICAL_STAGES[targetSeason]?.[round]) {
      const h = HISTORICAL_STAGES[targetSeason][round];
      race = {
        season: targetSeason,
        round: round,
        raceName: h.raceName,
        date: h.date || `${targetSeason}-01-01`,
        Circuit: h.Circuit || { circuitName: 'Историческая трасса', Location: { locality: '', country: '' } }
      };
    }
    if (!race) {
      race = {
        season: targetSeason,
        round: round,
        raceName: `Гран-при ${targetSeason} (Раунд ${round})`,
        Circuit: { circuitName: 'Трасса уточняется', Location: { locality: '', country: '' } }
      };
    }

    const signal = window._modalAbortController?.signal;
    const reserve = !hasKnownResults && !isFutureSeason
      ? await loadOpenF1Classification(targetSeason, race, { signal, priority: true }) : null;
    if (WinSeq.n !== winSeq || signal?.aborted) return;

    const rMoment = scheduleMoment(race);
    const future = !hasKnownResults && Boolean(
      (Number.isFinite(rMoment) && rMoment > Date.now()) ||
      (race.date ? new Date(race.date) > new Date() : false) ||
      (targetSeason > new Date().getFullYear())
    );

    _raceDetailsMemCache.set(memKey, { rRes, qRes, pRes, race });

    let results = (rRes?.data ? readRaces(rRes.data)[0]?.Results : null) || [];
    const pitStops = (pRes?.data ? readRaces(pRes.data)[0]?.PitStops : null) || [];
    const qualifying = (qRes?.data ? readRaces(qRes.data)[0]?.QualifyingResults : null) || [];

    const histFallback = (!results.length && typeof HISTORICAL_STAGES !== 'undefined') ? (HISTORICAL_STAGES[targetSeason]?.[round] || null) : null;
    if (histFallback) {
      if (!race || race.raceName.includes('Раунд')) {
        race = {
          season: targetSeason,
          round: round,
          raceName: histFallback.raceName,
          date: histFallback.date || `${targetSeason}-01-01`,
          Circuit: histFallback.Circuit || { circuitName: 'Историческая трасса', Location: { locality: '', country: '' } }
        };
      }
      if (!results.length && histFallback.winner) {
        results = [histFallback.winner];
      }
    }

    const winner = results[0];
    const fastest = (histFallback && histFallback.fastest) ? histFallback.fastest : findOfficialFastestLap(results);

    const movers = results.map(x => ({
      driver: x.Driver,
      grid: Number(x.grid) || 0,
      pos: Number(x.position) || 0,
      delta: (Number(x.grid) || 0) - (Number(x.position) || 0)
    })).filter(x => x.grid > 0 && x.pos > 0);
    const biggestGain = movers.filter(x => x.delta > 0).sort((a, b) => b.delta - a.delta)[0];
    const biggestDrop = movers.filter(x => x.delta < 0).sort((a, b) => a.delta - b.delta)[0];

    const resultsTableHtml = results.length ? `
      <h3>Результаты гонки</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Пилот</th>
              <th>Конструктор</th>
              <th class="num">Старт</th>
              <th class="num">Очки</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            ${results.map(x => `
              <tr data-driver="${esc(x.Driver?.driverId)}" data-season="${targetSeason}" tabindex="0">
                <td style="width:40px"><span class="pos-badge ${x.position === '1' ? 'p1' : x.position === '2' ? 'p2' : x.position === '3' ? 'p3' : ''}">${esc(x.position)}</span></td>
                <td><b>${esc(driverName(x.Driver))}</b></td>
                <td><span class="team-livery-bar" style="background:${teamColor(x.Constructor?.name)};display:inline-block;vertical-align:middle;margin-right:6px"></span>${esc(x.Constructor?.name || '—')}</td>
                <td class="num">${esc(x.grid || '—')}</td>
                <td class="num"><b>${fmtNum(x.points)}</b></td>
                <td class="subtle">${esc(x.status || 'Finished')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : future ? '<div class="empty">Гонка ещё не состоялась. Результаты появятся после финиша.</div>'
               : `<div class="error-box" style="margin-top:16px">
                    <span class="prov-badge prov-unavail">ДАННЫЕ НЕ ЗАГРУЖЕНЫ</span>
                    <p style="margin:8px 0 0">Не удалось загрузить результаты и телеметрию гонки (автономный режим или сбой сети).</p>
                    <button class="btn secondary" id="btnRetryRaceModal" style="margin-top:10px;font-size:12px;padding:6px 14px">${uiIcon('refresh')} Повторить загрузку</button>
                  </div>`;

    const qualTableHtml = qualifying.length ? `
      <h3 style="margin-top:22px">Результаты квалификации</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>#</th><th>Пилот</th><th>Конструктор</th><th class="num">Q1</th><th class="num">Q2</th><th class="num">Q3</th></tr>
          </thead>
          <tbody>
            ${qualifying.map(x => `
              <tr data-driver="${esc(x.Driver?.driverId)}" data-season="${targetSeason}" tabindex="0">
                <td style="width:40px"><span class="pos-badge ${x.position === '1' ? 'p1' : ''}">${esc(x.position)}</span></td>
                <td><b>${esc(driverName(x.Driver))}</b></td>
                <td>${esc(x.Constructor?.name || '—')}</td>
                <td class="num">${esc(x.Q1 || '—')}</td>
                <td class="num">${esc(x.Q2 || '—')}</td>
                <td class="num"><b>${esc(x.Q3 || '—')}</b></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    ` : '';

    if (reserve) {
      const cell = value => esc(typeof value === 'number' && Number.isFinite(value) ? fmtNum(value) : '—');
      const rows = reserve.results.map(row => `<tr>
        <td>${esc(row.position ?? '—')}</td><td><b>${esc(driverName(row.Driver))}</b></td>
        <td>${esc(row.Constructor.name || '—')}</td><td class="num">${cell(row.laps)}</td>
        <td class="num">${cell(row.points)}</td><td>${esc(row.status)}</td>
      </tr>`).join('');
      openModal(
        `<h2>${esc(ruGP(race.raceName))}</h2><p class="subtle">${esc(race.Circuit?.circuitName)} · ${esc(fmtSchedule(race))}</p>`,
        `${yasSlot}<h3>Результаты гонки</h3><p id="raceClassificationEdition" class="standing-asof"></p>
        ${racePodiumHtml(reserve.results)}
        <div class="table-wrap"><table aria-label="Результаты гонки OpenF1"><thead><tr>
          <th>#</th><th>Пилот</th><th>Конструктор</th><th>Круги</th><th>Очки</th><th>Статус</th>
        </tr></thead><tbody>${rows}</tbody></table></div>
        ${qualTableHtml}${Watch.button(targetSeason, race.round)}`
      );
      if (yasTest) yasMount(reserve.results, true);
      showDataEdition($('#raceClassificationEdition'), dataEdition(reserve), 'OpenF1');
      return;
    }

    const weatherLoc = race.Circuit?.Location || {};
    const weatherHtml = `
      <div id="raceWeatherBox" style="margin-bottom:18px">
        <div class="weather-card">
          <div class="weather-item">
            <span class="weather-label">Локация</span>
            <span class="weather-value">${esc(weatherLoc.locality || '')}, ${esc(weatherLoc.country || '')}</span>
          </div>
          <div class="weather-item">
            <span class="weather-label">Координаты</span>
            <span class="weather-value">${formatCoordinates(weatherLoc.lat, weatherLoc.long)}</span>
          </div>
          <div class="weather-item">
            <span class="weather-label">Погода сессии</span>
            <span class="weather-value">Загрузка метеоданных…</span>
          </div>
        </div>
      </div>
    `;

    const storyHtml = generateRaceStory(results, qualifying);
    const strategyHtml = generateRaceStrategy(pitStops, results, targetSeason);

    const raceCanonId = (typeof TRACK_ALIASES !== 'undefined' && TRACK_ALIASES[race.Circuit?.circuitId]) || race.Circuit?.circuitId;
    const raceSvgPath = (typeof CIRCUIT_PATHS !== 'undefined' && CIRCUIT_PATHS[raceCanonId]) || null;

    let raceViewerHtml = '';
    if (raceSvgPath) {
      raceViewerHtml = `
        <div class="circuit-viewport" id="raceCircuitViewport" style="margin-bottom:16px">
          <svg viewBox="0 0 500 500" class="circuit-svg-layer" id="raceCircuitSvg" role="img" aria-label="Схема трассы ${esc(race.Circuit?.circuitName || '')}">
            <path d="${raceSvgPath}" class="track-base-path"/>
          </svg>
        </div>
      `;
    } else {
      raceViewerHtml = trackImg(race.Circuit, 'track-hero');
    }

    openModal(
      `<h2>${esc(ruGP(race.raceName))}</h2><p class="subtle">${esc(race.Circuit?.circuitName)} · Раунд ${esc(race.round)} · Сезон ${targetSeason}</p>`,
      `
      <div class="modal-tabs" role="tablist" id="raceTabs">
        <button class="modal-tab ${!future && !results.length ? '' : 'active'}" role="tab" data-pane="overview">Обзор</button>
        <button class="modal-tab ${!future && !results.length ? 'active' : ''}" role="tab" data-pane="results">Результаты</button>
        ${race.Sprint ? '<button class="modal-tab" role="tab" data-pane="sprint">Спринт</button>' : ''}
        ${!future && results.length ? `
        <button class="modal-tab" role="tab" data-pane="strategy">Стратегия</button>
        <button class="modal-tab" role="tab" data-pane="positions">Позиции</button>
        <button class="modal-tab" role="tab" data-pane="telemetry">Телеметрия</button>
        <button class="modal-tab" role="tab" data-pane="timeline">Хронология / Круги</button>` : ''}
      </div>
      <section class="modal-pane" data-pane="overview">
      ${future ? '<div class="empty" style="margin-bottom:16px">Гонка ещё не состоялась. Результаты появятся после финиша.</div>' : ''}
      ${results.length ? yasSlot : ''}
      ${future ? '' : racePodiumHtml(results)}
      <div class="stat-grid" style="margin-bottom:18px">
        <div class="stat" id="raceDateStat"><b>${esc(fmtSchedule(race))}</b><span>Дата старта</span></div>
        <div class="stat" id="raceWinnerStat"><b>${winner ? esc(driverName(winner.Driver)) : (future ? 'Ожидается' : (results.length ? '—' : 'Не загружено'))}</b><span>Победитель</span></div>
        <div class="stat" id="raceFastestStat"><b>${fastest ? esc(driverName(fastest.Driver)) : (future ? 'Ожидается' : (targetSeason < 2004 ? 'Не регистрировался' : (results.length ? '—' : 'Не загружено')))}</b><span>Быстрый круг (${fastest?.FastestLap?.Time?.time || (future ? 'Ожидается' : (targetSeason < 2004 ? 'до 2004 г.' : (results.length ? '—' : 'Не загружено')))})</span></div>
        <div class="stat" id="racePitStopsStat"><b>${pitStops.length ? `${pitStops.length}` : (future ? 'Ожидается' : (targetSeason < 2011 ? 'Нет данных (до 2011)' : (results.length ? '0' : 'Не загружено')))}</b><span>Пит-стопов</span></div>
      </div>
      ${biggestGain || biggestDrop ? `
        <div class="stat-grid" style="margin-bottom:18px">
          ${biggestGain ? `<div class="stat"><b style="color:var(--green)">+${biggestGain.delta}</b><span>Прорыв: ${esc(driverName(biggestGain.driver))} (P${biggestGain.grid} → P${biggestGain.pos})</span></div>` : ''}
          ${biggestDrop ? `<div class="stat"><b style="color:var(--red2)">${biggestDrop.delta}</b><span>Потеря: ${esc(driverName(biggestDrop.driver))} (P${biggestDrop.grid} → P${biggestDrop.pos})</span></div>` : ''}
        </div>
      ` : ''}
      <div style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        ${future ? '' : Watch.button(targetSeason, race.round)}
        <button class="btn secondary share-race-btn" id="btnShareRaceReport" data-action="share-race-results" style="padding:8px 14px;font-size:12px;min-height:44px">Поделиться результатами · Экспорт в текстовый отчёт о гонке</button>
      </div>
      <div id="raceStoryBox">${storyHtml}</div>
      ${weatherHtml}
      ${raceViewerHtml}
      <div id="overviewStrategyHost" style="margin-top:18px"><div id="raceStrategyBox">${strategyHtml}</div></div>
      </section>
      <section class="modal-pane" data-pane="results">
${resultsTableHtml}
      ${qualTableHtml}
      </section>
      <section class="modal-pane" data-pane="sprint"><div id="raceSprintBox"><div class="loading">Загрузка результатов спринта…</div></div></section>
      <section class="modal-pane" data-pane="strategy">
      <div id="strategyPaneHost"></div>
      </section>
      <section class="modal-pane" data-pane="positions"><div id="positionsPaneHost"><div id="racePositionsBox"><div class="loading">Загрузка покруговых позиций (OpenF1 / Jolpica)…</div></div></div></section>
      <section class="modal-pane" data-pane="telemetry"><div id="raceTelemetryBox"><div class="loading">Загрузка телеметрии лучшего круга (OpenF1)…</div></div></section>
      <section class="modal-pane" data-pane="timeline">
      <div id="timelinePositionsHost" style="margin-bottom:18px"></div>
      <div id="raceTimelineBox">${renderRaceTimelineHtml(generateRaceTimeline(results, pitStops, qualifying, race), race.Circuit?.circuitId)}</div>
      <p class="subtle" id="raceControlSource" style="font-size:12px;margin:-8px 0 16px"></p>
      </section>
      `
    );

    const timelineInput = { results, pitStops, qualifying, raceControl: [] };
    window._lastRaceLapsModel = null;
    const raceInsights = { stints: null };
    const myStrategyBox = $('#raceStrategyBox');
    const moveStrategyBox = (hostId) => {
      const box = document.getElementById('raceStrategyBox') || myStrategyBox;
      const host = document.getElementById(hostId);
      if (box && host && box.parentElement !== host) host.appendChild(box);
    };
    const renderStrategyBox = () => {
      if (myStrategyBox && myStrategyBox.isConnected) {
        myStrategyBox.innerHTML = generateRaceStrategy(timelineInput.pitStops, timelineInput.results, targetSeason, raceInsights.stints);
      }
    };
    const ensureStintsLoaded = () => {
      if (targetSeason < OPENF1_FIRST_SEASON) return Promise.resolve(null);
      if (raceInsights.stints && typeof raceInsights.stints === 'object') return Promise.resolve(raceInsights.stints);
      if (raceInsights.stintsPromise) return raceInsights.stintsPromise;
      raceInsights.stintsLoading = true;
      raceInsights.stintsPromise = loadOpenF1Stints(targetSeason, race).then(st => {
        raceInsights.stintsLoading = false;
        raceInsights.stints = st || 'UNAVAILABLE';
        renderStrategyBox();
        return st;
      }).catch(() => {
        raceInsights.stintsLoading = false;
        raceInsights.stints = 'ERROR';
        renderStrategyBox();
        return null;
      });
      return raceInsights.stintsPromise;
    };
    if (!future && results.length) {
      ensureStintsLoaded();
    }
    if (future) {
      if (weatherLoc.lat && weatherLoc.long) {
        loadCircuitWeatherUI(Number(weatherLoc.lat), Number(weatherLoc.long), 'raceWeatherBox', race.date, 'Race', race.Circuit?.circuitId, race.time);
      }
    } else {
      renderRaceWeather(targetSeason, race, 'raceWeatherBox');
    }
    let _positionsLoaded = false;
    const ensurePositionsLoaded = (targetHostId) => {
      const posBox = document.getElementById('racePositionsBox');
      const host = document.getElementById(targetHostId);
      if (posBox && host && posBox.parentElement !== host) {
        host.appendChild(posBox);
      }
      if (_positionsLoaded) return;
      _positionsLoaded = true;
      loadLapPositions(targetSeason, race, timelineInput.results, timelineInput.pitStops, timelineInput.raceControl, raceInsights.stints || raceInsights.stintsPromise)
        .then(model => {
          if (WinSeq.n !== winSeq) return;
          window._lastRaceLapsModel = model;
          if (model?.stintsMap && Object.keys(model.stintsMap).length > 0 && (!raceInsights.stints || raceInsights.stints === 'UNAVAILABLE' || raceInsights.stints === 'ERROR')) {
            raceInsights.stints = model.stintsMap;
          }
          renderPositionsChart('racePositionsBox', model);
          renderStrategyBox();
        })
        .catch(() => { if (WinSeq.n === winSeq) renderPositionsChart('racePositionsBox', null); });
    };

    initModalTabs($('#modalBody'), {
      overview: () => moveStrategyBox('overviewStrategyHost'),
      sprint: () => renderSprintResults(targetSeason, race.round, 'raceSprintBox'),
      timeline: () => {
        ensurePositionsLoaded('timelinePositionsHost');
        if (targetSeason < OPENF1_FIRST_SEASON) return;
        loadOvertakeEvents(targetSeason, race, timelineInput.results, timelineInput.pitStops).then(ev => {
          if (WinSeq.n !== winSeq || !ev.length) return;
          timelineInput.raceControl = [...timelineInput.raceControl.filter(e => e.type !== 'OVERTAKE'), ...ev];
          rerenderTimeline();
        }).catch(() => {});
      },
      strategy: () => { moveStrategyBox('strategyPaneHost'); return ensureStintsLoaded(); },
      positions: () => ensurePositionsLoaded('positionsPaneHost'),
      telemetry: () => loadFastestLapTelemetry(targetSeason, race, timelineInput.results)
        .catch(() => null)
        .then(tel => { if (WinSeq.n === winSeq) renderTelemetry('raceTelemetryBox', tel); })
    });
    $('#raceTabs')?.addEventListener('click', e => {
      const btn = e.target.closest('.modal-tab');
      if (!btn) return;
      if (btn.dataset.pane === 'overview') moveStrategyBox('overviewStrategyHost');
      else if (btn.dataset.pane === 'strategy') moveStrategyBox('strategyPaneHost');
      else if (btn.dataset.pane === 'positions') ensurePositionsLoaded('positionsPaneHost');
      else if (btn.dataset.pane === 'timeline') ensurePositionsLoaded('timelinePositionsHost');
    });

    if (yasTest && results.length) yasMount(results);
    $('#btnRetryRaceModal')?.addEventListener('click', () => {
      _raceDetailsMemCache.delete(memKey);
      showRace(round, targetSeason);
    });

    $('#btnShareRaceReport')?.addEventListener('click', () => {
      showShareableRaceReport(race, winner, results, pitStops);
    });

    let currentTimelineFilter = 'ALL';
    const applyTimelineFilter = (filter) => {
      currentTimelineFilter = filter;
      $$('#timelineFilters .timeline-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
      $$('#timelineList .timeline-node').forEach(node => {
        const nType = node.dataset.type;
        const nRc = node.dataset.rc;
        let show = false;
        if (filter === 'ALL') show = true;
        else if (filter === 'RC') show = (nType === 'SAFETY_CAR' || nType === 'VSC' || nType === 'RED_FLAG' || !!nRc);
        else if (filter === 'SC') show = (nType === 'SAFETY_CAR' || nRc === 'SC');
        else if (filter === 'VSC') show = (nType === 'VSC' || nRc === 'VSC');
        else if (filter === 'RED') show = (nType === 'RED_FLAG' || nRc === 'RED');
        else if (filter === 'BATTLE') show = (nType === 'BATTLE' || nType === 'POSITION_GAIN');
        else if (filter === 'OVERTAKE') show = nType === 'OVERTAKE';
        else if (filter === 'STEWARDS') show = ['PENALTY', 'INVESTIGATION', 'STEWARD', 'DELETED'].includes(nType);
        else show = (nType === filter);
        node.style.display = show ? 'grid' : 'none';
      });
    };

    const bindTimelineFilters = () => {
      $$('#timelineFilters .timeline-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.filter;
          const next = (currentTimelineFilter === target && target !== 'ALL') ? 'ALL' : target;
          applyTimelineFilter(next);
        });
      });

      $$('.race-control-summary .rc-filter-trigger, #timelineList .rc-trigger-inline').forEach(trigger => {
        trigger.addEventListener('click', () => {
          const rc = trigger.dataset.rc;
          const next = (currentTimelineFilter === rc) ? 'ALL' : rc;
          applyTimelineFilter(next);
          toast(`Дирекция гонки: фильтр ${next === 'ALL' ? 'все' : next}`);
        });
      });
    };
    bindTimelineFilters();

    const rerenderTimeline = () => {
      const timelineBox = $('#raceTimelineBox');
      if (!timelineBox || !timelineBox.isConnected) return;
      timelineBox.innerHTML = renderRaceTimelineHtml(
        generateRaceTimeline(timelineInput.results, timelineInput.pitStops, timelineInput.qualifying, race, timelineInput.raceControl),
        race.Circuit?.circuitId
      );
      bindTimelineFilters();
      applyTimelineFilter(currentTimelineFilter);
    };

    if (!future && results.length) {
      const rcNote = $('#raceControlSource');
      if (rcNote) rcNote.textContent = targetSeason < OPENF1_FIRST_SEASON
        ? 'Флаги дирекции гонки (SC / VSC / RED) публикуются OpenF1 начиная с сезона 2023.'
        : 'Загрузка сообщений дирекции гонки (OpenF1)…';
      loadRaceControlEvents(targetSeason, race).then(rc => {
        if (!rcNote?.isConnected) return;
        if (rc.status !== 'OK') {
          if (targetSeason >= OPENF1_FIRST_SEASON) rcNote.textContent = 'Сообщения дирекции гонки для этого этапа не найдены в OpenF1.';
          return;
        }
        const flagCount = rc.events.filter(e => e.rcCategory).length;
        rcNote.textContent = flagCount
          ? `Дирекция гонки: ${flagCount} событ. (SC / VSC / красный флаг), решения стюардов и аннулированные круги · источник OpenF1`
          : 'Дирекция гонки: Safety Car, VSC и красных флагов не было · источник OpenF1';
        timelineInput.raceControl = [...rc.events, ...timelineInput.raceControl.filter(e => e.type === 'OVERTAKE')];
        rerenderTimeline();
      }).catch(() => {
        if (rcNote?.isConnected) rcNote.textContent = 'OpenF1 недоступен: флаги дирекции гонки не загружены.';
      });
    }

    if (fetchJobs.length > 0 && rRes) {
      Promise.allSettled(fetchJobs).then(() => {
        if (WinSeq.n !== winSeq || !$('#modal')?.classList.contains('open')) return;
        const currentTitle = $('#modalTitle h2')?.textContent;
        const expectedRuTitle = ruGP(race?.raceName || '');
        if (!currentTitle || (!currentTitle.includes(expectedRuTitle) && !currentTitle.includes(race?.raceName || ''))) return;

        const freshResults = (rRes?.data ? readRaces(rRes.data)[0]?.Results : null) || results;
        const freshPitStops = (pRes?.data ? readRaces(pRes.data)[0]?.PitStops : null) || pitStops;
        const freshQualifying = (qRes?.data ? readRaces(qRes.data)[0]?.QualifyingResults : null) || qualifying;
        const freshWinner = freshResults[0];
        const freshFastest = findOfficialFastestLap(freshResults);

        _raceDetailsMemCache.set(memKey, { rRes, qRes, pRes, race });

        const pitEl = $('#racePitStopsStat b');
        if (pitEl) {
          pitEl.textContent = freshPitStops.length
            ? `${freshPitStops.length}`
            : (future ? 'Ожидается' : (targetSeason < 2011 ? 'Нет данных (до 2011)' : (freshResults.length ? '0' : 'Не загружено')));
        }
        const winnerEl = $('#raceWinnerStat b');
        if (winnerEl && freshWinner) {
          winnerEl.textContent = driverName(freshWinner.Driver);
        }
        const fastestEl = $('#raceFastestStat b');
        const fastestSpan = $('#raceFastestStat span');
        if (fastestEl && freshFastest) {
          fastestEl.textContent = driverName(freshFastest.Driver);
          if (fastestSpan) {
            fastestSpan.textContent = `Быстрый круг (${freshFastest?.FastestLap?.Time?.time || '—'})`;
          }
        }
        if (freshPitStops.length || freshResults.length) {
          Object.assign(timelineInput, { results: freshResults, pitStops: freshPitStops, qualifying: freshQualifying });
          if (!future) ensureStintsLoaded();
          renderStrategyBox();
        }
        if (freshPitStops.length) {
          Object.assign(timelineInput, { results: freshResults, pitStops: freshPitStops, qualifying: freshQualifying });
          rerenderTimeline();
        }
        const shareBtn = $('#btnShareRaceReport');
        if (shareBtn) {
          const freshBtn = shareBtn.cloneNode(true);
          shareBtn.parentNode?.replaceChild(freshBtn, shareBtn);
          freshBtn.addEventListener('click', () => {
            showShareableRaceReport(race, freshWinner, freshResults, freshPitStops);
          });
        }
      });
    }
    if (!cachedRace && !future && results.length && targetSeason >= OPENF1_FIRST_SEASON) {
      await Promise.race([ensureStintsLoaded(), new Promise(r => setTimeout(r, 1800))]);
    }
  } catch (err) {
    if (WinSeq.n !== winSeq) return;
    console.error('SHOWRACE_ERROR:', err);
    openModal('<h2>Ошибка</h2>', '<div class="error-box">Не удалось загрузить данные этапа. ' + esc(err?.message || '') + '</div>');
  }
}

function seasonMapLand() {
  return {"eurasia":[[-9.5,37],[-9,43.5],[-1.8,43.4],[-1.2,46],[-4.5,48.4],[-1.5,48.7],[1.5,50.5],[4,51.5],[8,53.7],[8.5,57],[10.5,57.7],[10,54.5],[14,54],[20,54.5],[22,57],[24,59.4],[30,60],[23,60],[21.5,63],[25,65.5],[22,65.8],[17.5,62],[19,59.5],[16,56.5],[13,55.5],[11,59],[6,58.5],[5,61.5],[14,67.5],[20,70],[28,71],[33,69.3],[41,67],[44,68.5],[60,69],[68,72.5],[80,73.5],[95,76],[106,77.5],[113,74],[130,71],[140,72.5],[160,69.5],[170,70],[180,68.5],[180,65],[170,60],[163,59.5],[156,51],[156.5,57],[142,59],[137,54],[141,52],[140,47.5],[135,43],[130,42.5],[129.5,35],[126,34.5],[126.5,37.5],[124.5,40],[121.5,39],[119.5,37],[122.5,37],[120.5,32],[122,30],[120,26],[116,22.5],[110,21],[108,16],[109,12],[105,8.5],[103,10.5],[100.5,13],[99.5,8],[103.5,1.5],[100.5,3],[98,8],[98.5,16],[94,16],[92,21],[87,21.5],[80,15.5],[77.5,8],[73,17],[72.5,21],[68.5,23.5],[66.5,25],[57,25.5],[56.5,27],[51,28],[48.5,30],[50,26.5],[52,24],[56,26],[59,23],[55,17],[52,16],[43,13],[39,21],[35,28],[34.5,31],[36,36],[32,36.5],[27,37],[26,40],[29,41],[36,41.5],[41,41],[38,45],[34,45],[33.5,46],[30,45.5],[28.5,43],[28,41],[26,40.5],[24,40],[23,37],[21,38],[19.5,41.5],[16,43.5],[13.5,45.5],[12.5,44],[16,41.5],[18.5,40],[16,38],[15.5,40],[12,42],[10,44],[7,43.5],[3,43],[3,41.5],[0.5,40],[-0.5,38.5],[-2,36.8],[-5.5,36]],"namerica":[[-168,66],[-156,71.5],[-140,69.5],[-125,70],[-110,68],[-95,72],[-85,70],[-82,63],[-93,59],[-92,57],[-80,52],[-79,55],[-77,62],[-70,61],[-64,60],[-61,56],[-56,52],[-60,47],[-66,44],[-70,42],[-74,40],[-76,35],[-81,31],[-80,25.5],[-82,27],[-83,29.5],[-89,30],[-93,29.5],[-97,27],[-97.5,22],[-95,18.5],[-91,18.5],[-90,21],[-87,21],[-88,16],[-83.5,15],[-83,10],[-79.5,9.5],[-77.5,8],[-80,7.5],[-83,8.5],[-86,11],[-87.5,13],[-91.5,14],[-96,15.8],[-101,17.5],[-105.5,20],[-106,23],[-110,27],[-113,31],[-115,30],[-117,32.5],[-121,35],[-123.5,38.5],[-124.5,42],[-124,46.5],[-123,49],[-128,51],[-130,54.5],[-134,58],[-140,60],[-146,60.5],[-152,59],[-158,57],[-162,55.5],[-165,60],[-166,63]],"greenland":[[-73,78],[-60,82],[-30,83],[-20,80],[-20,72],[-23,69],[-40,65],[-44,60],[-50,62],[-54,67],[-58,75]],"samerica":[[-77.5,8],[-72,12],[-64,10.5],[-60,8],[-52,5],[-50,0],[-45,-1.5],[-35,-5],[-35,-9],[-39,-14],[-39,-18],[-41,-22],[-48,-26],[-48.5,-28.5],[-53,-34],[-57,-35],[-58,-38.5],[-62,-39],[-65,-41],[-65,-45],[-67.5,-46],[-66,-48],[-69,-51],[-68.5,-55],[-72,-53.5],[-75,-50],[-73.5,-42],[-73.5,-37],[-71.5,-30],[-70.5,-20],[-70,-18],[-76,-14],[-81,-6],[-80,-2],[-80,1],[-77.5,4]],"africa":[[-17,21],[-16,28],[-10,30],[-6,35.8],[10,37],[11,33],[20,31.5],[25,32],[32,31],[34.5,28],[38,21],[43,12.5],[51,12],[51,10.5],[41,-1],[39.5,-5],[40.5,-11],[35,-20],[35.5,-24],[32.5,-28.5],[28,-33],[20,-34.8],[18,-32],[14.5,-22.5],[12,-17],[13.5,-12],[12,-5],[9,-1],[9.5,4],[4,6.2],[-2,5],[-8,4.5],[-13,8],[-17,14.5]],"australia":[[114,-22],[122,-18],[130,-12],[136,-12],[136,-15],[141,-17],[142.5,-10.5],[146,-19],[153,-26],[153,-30],[150,-37.5],[146,-39],[140,-38],[135,-34.5],[131,-31.5],[124,-33.5],[115,-34.5],[114,-28]],"uk":[[-5.5,50],[1.5,51],[1.8,53],[-0.5,54.5],[-2,57.5],[-3,58.5],[-6,58],[-5,55],[-3,54],[-4.5,52]],"ireland":[[-10,52],[-6,52],[-6,55],[-8,55],[-10,54]],"japan":[[130,31],[132,34],[135,34.5],[140,35],[141,38.5],[141.5,41.5],[140.5,41],[139.8,38],[136.5,37],[133,35.5],[131,34.5]],"sumatra":[[95,5.5],[98,4],[104,-2],[106,-6],[101,-3.5]]};
}

async function renderSeasonMap(races, season, isCurrent = () => true) {
  if (isCurrent() && SeasonMap.render(races, season, seasonMapLand)) bindSeasonMapPins($('#seasonMap'));
}

function findSeasonMapPin(svg, x, y) {
  // Measure in CSS pixels so the touch radius stays the same at every zoom level.
  const bounds = svg.getBoundingClientRect();
  let best = null, distance = 22;
  for (const pin of svg.querySelectorAll('.sm-pin[tabindex="0"]')) {
    const center = pin.getScreenCTM();
    if (!center || center.e < bounds.left || center.e > bounds.right || center.f < bounds.top || center.f > bounds.bottom) continue;
    const delta = Math.hypot(x - center.e, y - center.f);
    if (delta < distance) {
      best = pin;
      distance = delta;
    }
  }
  return best;
}

function bindSeasonMapPins(box) {
  if (box.dataset.bound) return;
  box.dataset.bound = '1';
  const hide = () => { box.querySelector('.sm-tip').hidden = true; };
  const open = pin => showRace(pin.dataset.race, Number(pin.dataset.season));
  const show = pin => {
    const tip = box.querySelector('.sm-tip');
    const r = pin.getBoundingClientRect(), b = box.getBoundingClientRect();
    tip.innerHTML = `<b>${esc(pin.dataset.name)}</b><small>Этап ${esc(pin.dataset.race)} · ${esc(pin.dataset.place)}</small>`;
    tip.hidden = false;
    const width = tip.offsetWidth;
    const left = r.left - b.left + (r.width - width) / 2;
    tip.style.left = `${Math.max(0, Math.min(left, box.clientWidth - width))}px`;
    tip.style.top = `${r.top - b.top}px`;
  };
  box.addEventListener('pointerover', e => { const pin = e.target.closest('.sm-pin'); if (pin) show(pin); });
  box.addEventListener('pointerout', e => { if (e.target.closest('.sm-pin')) hide(); });
  box.addEventListener('focusin', e => { const pin = e.target.closest('.sm-pin'); if (pin) show(pin); });
  box.addEventListener('focusout', hide);
  box.addEventListener('click', e => {
    const svg = e.target.closest('svg');
    if (!svg) return;
    const pin = e.detail === 0 ? e.target.closest('.sm-pin[tabindex="0"]') : findSeasonMapPin(svg, e.clientX, e.clientY);
    if (pin) open(pin);
  });
  box.addEventListener('keydown', e => {
    const pin = e.target.closest('.sm-pin[tabindex="0"]');
    if (pin && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      open(pin);
    }
  });
}

function driverRadarData(season, driverId) {
  computeDriverTraits(season);
  const st = _traitStats.get(Number(season));
  const mine = st?.per?.[driverId];
  if (!st || !mine || mine.starts < Math.max(3, st.rounds * 0.5)) return null;
  const field = Object.values(st.per).filter(x => x.starts >= Math.max(3, st.rounds * 0.5));
  const defs = [
    { label: 'Победы', v: x => x.wins / x.starts, fmt: x => `${x.wins} из ${x.starts}` },
    { label: 'Подиумы', v: x => x.podiums / x.starts, fmt: x => `${x.podiums} из ${x.starts}` },
    { label: 'Поулы', v: x => x.poles / x.starts, fmt: x => `${x.poles} из ${x.starts}`, needsQual: true },
    { label: 'Очки в гонках', v: x => x.pts / x.starts, fmt: x => `${x.pts} из ${x.starts}` },
    { label: 'Быстрые круги', v: x => x.fastest / x.starts, fmt: x => `${x.fastest}` },
    { label: 'Атака на старте', v: x => (x.gainN ? Math.max(0, x.gain / x.gainN) : 0), fmt: x => `${x.gainN ? (x.gain / x.gainN > 0 ? '+' : '') + (x.gain / x.gainN).toFixed(1) : '0'} поз.` },
    { label: 'Надёжность', v: x => 1 - x.dnf / x.starts, fmt: x => `${x.dnf} ${ruPlural(x.dnf, ['сход', 'схода', 'сходов'])}` }
  ].filter(d => !d.needsQual || st.qualRounds >= st.rounds);
  return defs.map(d => { const best = Math.max(...field.map(d.v)); const val = d.v(mine); return { label: d.label, share: best > 0 ? Math.min(1, Math.max(0, val / best)) : 0, text: d.fmt(mine) }; });
}

function driverRadarHtml(data, color) {
  if (!data?.length) return '';
  const n = data.length, cx = 150, cy = 150, R = 105;
  const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const rings = [0.25, 0.5, 0.75, 1].map(k => `<polygon points="${data.map((_, i) => pt(i, R * k).map(v => v.toFixed(1)).join(',')).join(' ')}"/>`).join('');
  const spokes = data.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('');
  const area = data.map((d, i) => pt(i, R * Math.max(d.share, 0.02)).map(v => v.toFixed(1)).join(',')).join(' ');
  const labels = data.map((d, i) => { const [x, y] = pt(i, R + 22); const anchor = Math.abs(x - cx) < 8 ? 'middle' : x > cx ? 'start' : 'end'; return `<text class="radar-label" x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}">${esc(d.label)}</text>`; }).join('');
  const dots = data.map((d, i) => { const [x, y] = pt(i, R * Math.max(d.share, 0.02)); return `<circle class="radar-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2"/>`; }).join('');
  const reticle = `<g class="radar-reticle" aria-hidden="true"><line x1="${cx - 10}" y1="${cy}" x2="${cx + 10}" y2="${cy}" class="radar-reticle-cross"/><line x1="${cx}" y1="${cy - 10}" x2="${cx}" y2="${cy + 10}" class="radar-reticle-cross"/><circle cx="${cx}" cy="${cy}" r="2.2" class="radar-reticle-core"/></g>`;
  const azimuth = `<g class="radar-azimuth" aria-hidden="true"><text x="${cx}" y="${(cy - R - 6).toFixed(1)}" text-anchor="middle" class="radar-azimuth-mark">000°</text><text x="${(cx + R + 14).toFixed(1)}" y="${(cy + 3).toFixed(1)}" text-anchor="start" class="radar-azimuth-mark">090°</text><text x="${cx}" y="${(cy + R + 15).toFixed(1)}" text-anchor="middle" class="radar-azimuth-mark">180°</text><text x="${(cx - R - 14).toFixed(1)}" y="${(cy + 3).toFixed(1)}" text-anchor="end" class="radar-azimuth-mark">270°</text></g>`;
  const rangeMarks = `<g class="radar-ranges" aria-hidden="true"><text x="${cx + 3}" y="${(cy - R * 0.25 + 3).toFixed(1)}" class="radar-range-mark">25%</text><text x="${cx + 3}" y="${(cy - R * 0.50 + 3).toFixed(1)}" class="radar-range-mark">50%</text><text x="${cx + 3}" y="${(cy - R * 0.75 + 3).toFixed(1)}" class="radar-range-mark">75%</text><text x="${cx + 3}" y="${(cy - R * 1.00 + 3).toFixed(1)}" class="radar-range-mark">MAX</text></g>`;
  return `<div class="radar-card"${color ? ` style="--tp:${color}"` : ''}><span class="hud-corner tl" aria-hidden="true"></span><span class="hud-corner tr" aria-hidden="true"></span><span class="hud-corner bl" aria-hidden="true"></span><span class="hud-corner br" aria-hidden="true"></span><svg viewBox="-70 0 440 300" role="img" aria-label="Профиль пилота: ${data.map(d => `${d.label} ${Math.round(d.share * 100)}%`).join(', ')}"><g class="radar-grid">${rings}${spokes}</g>${rangeMarks}${azimuth}${reticle}<polygon class="radar-area" points="${area}"/>${dots}${labels}</svg>
    <div><div class="radar-list">${data.map((d, i) => {
      const pct = Math.round(d.share * 100);
      return `<div class="radar-ch"><span>${esc(d.label)} <small>${esc(d.text)}</small></span><span class="radar-ch-bar" aria-hidden="true"><i style="width:${pct}%"></i></span><b>${pct}%</b></div>`;
    }).join('')}</div>
    <p class="subtle chart-note">100% — лучший в сезоне <button type="button" class="info-tip" aria-label="Как считается профиль" aria-expanded="false"><span aria-hidden="true">i</span></button><span class="info-tip-body" hidden>100% — лучший показатель среди пилотов сезона. Считается по результатам этапов, которые есть во встроенных данных.</span></p></div></div>`;
}

async function landCardPhoto(target, kind) {
  const f = PhotoFlight.from;
  PhotoFlight.from = null;
  if (!f || f.kind !== kind || Date.now() - f.t > 4000 || !target || Motion.reduced()) return;
  const box = $('#modalBox');
  const signal = window._modalAbortController?.signal;
  if (!signal || signal.aborted || !target.animate) return;
  const ghost = new Image();
  ghost.alt = '';
  ghost.className = 'photo-flight';
  ghost.referrerPolicy = 'no-referrer';
  ghost.src = f.src;
  const stop = () => {
    ghost.getAnimations().forEach(animation => animation.cancel());
    ghost.remove();
    target.classList.remove('flight-hide');
  };
  signal.addEventListener('abort', stop, { once: true });
  // Скрываем портрет до первого кадра, чтобы он не мелькнул в шапке перед перелётом.
  target.classList.add('flight-hide');
  try {
    await Promise.all(box.getAnimations().map(animation => animation.finished));
    if (!target.isConnected || signal.aborted || box.scrollTop > 0) return;
    const to = target.getBoundingClientRect();
    if (!to.width || !to.height || to.bottom <= 0 || to.top >= innerHeight) return;
    Object.assign(ghost.style, { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px`,
      objectFit: kind === 'team' ? 'contain' : 'cover', objectPosition: 'center top' });
    document.body.appendChild(ghost);
    box.addEventListener('scroll', stop, { once: true });
    const from = `translate(${f.rect.left - to.left}px, ${f.rect.top - to.top}px) scale(${f.rect.width / to.width}, ${f.rect.height / to.height})`;
    await ghost.animate([{ transform: from, borderRadius: f.radius }, { transform: 'none', borderRadius: '0px' }],
      { duration: 280, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished;
  } catch {} finally {
    signal.removeEventListener('abort', stop);
    box.removeEventListener('scroll', stop);
    stop();
  }
}

async function loadStandingsPage({ signal = null, force = false } = {}) {
  const season = Number($('#standingsSeason').value);
  setPageSeason('standings', season);
  const local = state.standings?.season === season ? state.standings : null;
  const driverData = readSnapshot(`${season}/driverstandings.json`)?.data;
  const teamData = readSnapshot(`${season}/constructorstandings.json`)?.data;
  const fastDrivers = local?.drivers || readDrivers(driverData);
  const fastTeams = local?.teams || readTeams(teamData);
  showStandingsDates('standings', local || { drivers: fastDrivers, teams: fastTeams, races: readRaces(readSnapshot(`${season}.json`)?.data),
    editions: { drivers: standingsEdition(driverData, 'snapshot'), teams: standingsEdition(teamData, 'snapshot') } });
  if (fastDrivers?.length && fastTeams?.length) {
    $('#standingsCaption').textContent = `${season}`;
    $('#driversTable').innerHTML = renderDriverTable(fastDrivers, 24, season);
    renderStandingsFight(season, fastDrivers);
    PageMotif.stat('standings', fastDrivers[0]?.points, `Лидер: ${driverName(fastDrivers[0]?.Driver)}`);
    $('#constructorsTable').innerHTML = renderTeamTable(fastTeams, season);
    PosMoves.decorateAll(season);
  } else {
    $('#driversTable').innerHTML = Skeletons.table(8, 6);
    $('#constructorsTable').innerHTML = Skeletons.table(6, 5);
  }
  try {
    const b = await loadSeasonBundle(season, { signal, force });
    if (signal?.aborted || Number($('#standingsSeason').value) !== season) return;
    $('#standingsCaption').textContent = `${season}`;
    state.pageData.standings = { season, b };
    showStandingsDates('standings', b);
    $('#driversTable').innerHTML = renderDriverTable(b.drivers, 24, season);
    renderStandingsFight(season, b.drivers);
    PageMotif.stat('standings', b.drivers[0]?.points, `Лидер: ${driverName(b.drivers[0]?.Driver)}`);
    $('#constructorsTable').innerHTML = renderTeamTable(b.teams, season);
    if (!navigator.webdriver && navigator.onLine && !$('#posHistoryChart')) setTimeout(() => { if (state.tab === 'standings' && Number($('#standingsSeason')?.value) === season && !$('#posHistoryChart')) PosHistory.show(season); }, 900);
    PosMoves.decorateAll(season);
  } catch {
    if (signal?.aborted || Number($('#standingsSeason').value) !== season) return;
    showStandingsDates('standings', null);
    $('#driversTable').innerHTML = '<div class="error-box"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:8px 0 0">Не удалось загрузить зачёт пилотов.</p><button class="btn secondary" style="margin-top:8px" onclick="loadStandingsPage()">Повторить попытку</button></div>';
    $('#constructorsTable').innerHTML = '<div class="error-box"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:8px 0 0">Не удалось загрузить зачёт команд.</p></div>';
  }
}

async function loadCircuitsPage() {
  populateCircuitFilters();
  renderCircuitCatalog();
  PageMotif.circuits();
}

async function loadTeamsPage({ signal = null } = {}) {
  const season = Number($('#teamSeason').value);
  setPageSeason('teams', season);
  { const n = state.standings?.teams?.length || readTeams(readSnapshot(`${season}/constructorstandings.json`)?.data).length; if (n) PageMotif.stat('teams', n, `${ruPlural(n, ['команда', 'команды', 'команд'])} в сезоне ${season}`); }

  const fastTeams = (state.standings?.season === season ? state.standings.teams : null) ||
                    readTeams(readSnapshot(`${season}/constructorstandings.json`)?.data);
  const fastDrivers = (state.standings?.season === season ? state.standings.drivers : null) ||
                      readDrivers(readSnapshot(`${season}/driverstandings.json`)?.data);
  if (fastTeams?.length) {
    renderTeams(fastTeams, fastDrivers || [], season);
  } else {
    $('#teamGrid').innerHTML = Skeletons.cards(6);
  }
  try {
    const b = await loadSeasonBundle(season, { signal });
    if (signal?.aborted || Number($('#teamSeason').value) !== season) return;
    state.pageData.teams = { season, b };
    renderTeams(b.teams, b.drivers, season);
  } catch {
    if (signal?.aborted) return;
    if (!$('#teamGrid .team-card')) {
      $('#teamGrid').innerHTML = '<div class="error-box"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:8px 0 0">Не удалось загрузить команды сезона.</p><button class="btn secondary" style="margin-top:8px" onclick="loadTeamsPage()">Повторить попытку</button></div>';
    }
  }
}

async function loadHistory({ signal = null } = {}) {
  const season = Number($('#historySeason').value);
  setPageSeason('history', season);
  try {
    const b = await loadSeasonBundle(season, { signal });
    if (signal?.aborted || Number($('#historySeason').value) !== season) return;
    $('#historyTable').innerHTML = renderDriverTable(b.drivers, 30, season);
    $('#historyCaption').textContent = `${season}`;
    $('#historyTeams').innerHTML = b.teams.length ? renderTeamTable(b.teams, season) : '<div class="empty">Кубок конструкторов разыгрывается с 1958 года.</div>';
    PosMoves.decorateAll(season);
    if (!$('#championsArchive .champ-grid')) renderChampionsArchive();
    const champ = b.drivers[0];
    PageMotif.history(season, champ);
    const championCard = $('#historyChampion');
    ImageObserver.clear(championCard);
    championCard.innerHTML = champ ? `
      <div style="display:flex;align-items:center;gap:14px;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--panel2)">
        <div class="avatar" style="width:64px;height:64px;font-size:1.3rem" data-wiki="${esc(champ.Driver.url || '')}">${esc((champ.Driver.givenName || '?')[0])}${esc((champ.Driver.familyName || '?')[0])}</div>
        <div>
          <div class="eyebrow" style="color:var(--gold)">${season < CURRENT_SEASON ? `${uiIcon('trophy')} ЧЕМПИОН МИРА ${season}` : `ЛИДЕР СЕЗОНА ${season}`}</div>
          <h3 style="margin:2px 0">${esc(driverName(champ.Driver))}</h3>
          <p class="subtle" style="margin:0">${fmtNum(champ.points)} ${ruPlural(champ.points, ['очко', 'очка', 'очков'])} · ${esc(champ.Constructors?.[0]?.name || '—')}</p>
        </div>
      </div>
    ` : '<div class="empty">Нет данных о победителе сезона.</div>';

    drawChart('historyChart', 'bar', b.drivers.slice(0, 8).map(x => x.Driver.familyName), [{
      label: `${season} · очки пилотов`,
      data: b.drivers.slice(0, 8).map(x => Number(x.points) || 0),
      backgroundColor: '#e10600'
    }]);
    ImageObserver.observeAll(championCard);
  } catch {
    if (signal?.aborted) return;
    $('#historyTable').innerHTML = '<div class="error-box"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:8px 0 0">Не удалось загрузить историю сезона.</p></div>';
    if (state.charts['historyChart']) state.charts['historyChart'].destroy();
  }
}

async function exportUpdatedHtmlFile() {
  try {
    toast('Формирование обновлённого HTML файла…');

    const idbEntries = (typeof f1IdbStore !== 'undefined' && f1IdbStore.getAll)
      ? await f1IdbStore.getAll()
      : [];

    const currentSnap = getEmbeddedSnapshot() || {};
    const endpointsMap = Object.assign({}, currentSnap.endpoints || {});

    let newEntriesCount = 0;
    for (const item of idbEntries) {
      if (item && item.path && item.data) {
        const clean = String(item.path).replace(/^\/+/, '');
        endpointsMap[clean] = item.data;
        newEntriesCount++;
      }
    }

    const seasonsSet = new Set(currentSnap._metadata?.seasons || [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]);
    for (const key of Object.keys(endpointsMap)) {
      const match = key.match(/^(\d{4})/);
      if (match) seasonsSet.add(Number(match[1]));
    }
    const seasons = Array.from(seasonsSet).sort((a, b) => a - b);

    const mergedSnapshot = [{
      _metadata: {
        generatedAt: new Date().toISOString(),
        version: '2.2-embedded-full',
        seasons,
        source: 'Jolpica F1 API + Ergast Database Archive + Embedded Snapshot + Local IndexedDB Sync',
        totalEndpoints: Object.keys(endpointsMap).length
      },
      endpoints: endpointsMap
    }];

    const serializedSnapshot = JSON.stringify(mergedSnapshot);
    const safeSnapshotJson = serializedSnapshot.replace(/</g, '\\u003c');

    let fullHtml = '';
    try {
      if (typeof window !== 'undefined' && window.location && window.location.href) {
        const resp = await fetch(window.location.href);
        if (resp.ok) {
          const rawHtml = await resp.text();
          const snapTagRegex = new RegExp('<' + 'script\\s+type="application/json"\\s+id="f1-snapshot">[\\s\\S]*?<\\/' + 'script>', 'i');
          if (snapTagRegex.test(rawHtml)) {
            fullHtml = rawHtml.replace(
              snapTagRegex,
              () => '<' + 'script type="application/json" id="f1-snapshot">\n' + safeSnapshotJson + '\n<' + '/script>'
            );
          }
        }
      }
    } catch (fetchErr) {
      console.warn('Fetch template fallback to DOM outerHTML:', fetchErr);
    }

    if (!fullHtml) {
      const docClone = document.documentElement.cloneNode(true);
      docClone.querySelectorAll('.modal').forEach(m => { m.style.display = 'none'; });
      const toastEl = docClone.querySelector('#toast');
      if (toastEl) {
        toastEl.hidden = true;
        toastEl.textContent = '';
      }

      const snapEl = docClone.querySelector('#f1-snapshot');
      if (snapEl) {
        snapEl.textContent = '\n' + safeSnapshotJson + '\n';
      }

      fullHtml = `<!DOCTYPE html>\n` + docClone.outerHTML;
    }

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    const dateStr = new Date().toISOString().slice(0, 10);
    a.download = `f1_timeline_synced_${dateStr}.html`;
    document.body.appendChild(a);
    a.click();

    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(blobUrl);
    }, 2000);

    toast(`Экспорт завершён: ${Object.keys(endpointsMap).length} эндпоинтов встроено (+${newEntriesCount} из IndexedDB)`);
    return true;
  } catch (err) {
    console.error('exportUpdatedHtmlFile failed:', err);
    toast('Ошибка при экспорте HTML файла. Подробности в консоли.');
    return false;
  }
}

function getOfflineSimulatedWeather() {
  return { current: {}, isUnavailable: true };
}

async function fetchCircuitWeather(lat, lon, date = null, session = 'Race', circuitId = null, sessionTime = null, signal = null) {
  if (signal?.aborted) return getOfflineSimulatedWeather(lat, lon, date);
  const sessionName = session || 'Race';
  const coordsStr = `${lat.toFixed(4)},${lon.toFixed(4)}`;
  const dateStr = date ? (typeof date === 'string' ? date.split('T')[0] : 'current') : 'current';
  const cId = circuitId || 'f1';
  const sTimeStr = sessionTime ? String(sessionTime).replace(/[^0-9:]/g, '') : 'none';
  const key = `weather:${cId}:${dateStr}:${sessionName}:${sTimeStr}:${coordsStr}`;
  const cached = readCache(key, { maxAgeMs: 20 * 60 * 1000, allowStale: false });
  if (Number.isFinite(cached?.data?.current?.temperature_2m)) return { ...cached.data, fromCache: true };
  if (signal?.aborted) return getOfflineSimulatedWeather(lat, lon, date);

  const isHistorical = date && (new Date(date).getTime() < Date.now() - 24 * 3600 * 1000);

  if (isHistorical && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    try {
      const archUrl = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&start_date=${dateStr}&end_date=${dateStr}&hourly=temperature_2m,soil_temperature_0_to_7cm,direct_normal_irradiance,precipitation,wind_speed_10m,wind_direction_10m,relative_humidity_2m,cloud_cover&timezone=auto`;
      const report = await DataGateway.network('meteo', archUrl, { signal, timeout: 2500, retries: 0, priority: true });
      if (!Array.isArray(report?.hourly?.time) || !report.hourly.time.length || !report.hourly.temperature_2m?.some(Number.isFinite)) throw new DataRequestError('Метеоданные не опубликованы');
      const data = { ...report };
      if (data.hourly) {
        const h = data.hourly;
        let idx = 14; // Default midday 14:00 local
        let isApprox = true;
        if (sessionTime && typeof sessionTime === 'string') {
          const parts = sessionTime.split(':');
          const hour = parseInt(parts[0], 10);
          const minute = parts.length > 1 ? parseInt(parts[1], 10) : 0;
          if (!isNaN(hour) && hour >= 0 && hour < 24) {
            const roundedHour = (!isNaN(minute) && minute >= 30) ? Math.min(23, hour + 1) : hour;
            idx = roundedHour;
            isApprox = false;
          }
        }
        idx = Math.min(idx, (h.time ? h.time.length - 1 : 14));
        data.current = {
          temperature_2m: h.temperature_2m ? h.temperature_2m[idx] : null,
          surface_proxy: h.soil_temperature_0_to_7cm ? h.soil_temperature_0_to_7cm[idx] : null,
          direct_normal_irradiance: h.direct_normal_irradiance ? h.direct_normal_irradiance[idx] : null,
          relative_humidity_2m: h.relative_humidity_2m ? h.relative_humidity_2m[idx] : null,
          precipitation_probability: null, // Historical ERA5 archive does not provide precipitation probability
          precipitation: h.precipitation ? h.precipitation[idx] : 0.0,
          cloud_cover: h.cloud_cover ? h.cloud_cover[idx] : null,
          wind_speed_10m: h.wind_speed_10m ? h.wind_speed_10m[idx] : null,
          wind_direction_10m: h.wind_direction_10m ? h.wind_direction_10m[idx] : null
        };
        data.isHistorical = true;
        data.isApproximate = isApprox;
        data.sessionHour = idx;
      }
      if (!Number.isFinite(data.current?.temperature_2m)) throw new DataRequestError('Метеоданные не опубликованы');
      const ts = Date.now();
      Health.recordData('meteo', ts);
      writeCache(key, data, { provider: 'meteo', receivedAt: ts, lastSuccessAt: ts });
      return data;
    } catch { /* The last usable weather report remains cached. */ }
  } else if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    try {
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,relative_humidity_2m,precipitation,precipitation_probability,cloud_cover,wind_speed_10m,wind_direction_10m,direct_normal_irradiance&start_date=${dateStr}&end_date=${dateStr}&timezone=auto`;
      const report = await DataGateway.network('meteo', forecastUrl, { signal, timeout: 2500, retries: 0, priority: true });
      if (!Array.isArray(report?.hourly?.time) || !report.hourly.time.length || !report.hourly.temperature_2m?.some(Number.isFinite)) throw new DataRequestError('Метеоданные не опубликованы');
      const data = { ...report };
      if (data.hourly) {
        const h = data.hourly;
        let idx = 14;
        if (sessionTime && typeof sessionTime === 'string') {
          const parts = sessionTime.split(':');
          const hour = parseInt(parts[0], 10);
          const minute = parts.length > 1 ? parseInt(parts[1], 10) : 0;
          if (!isNaN(hour) && hour >= 0 && hour < 24) {
            idx = (!isNaN(minute) && minute >= 30) ? Math.min(23, hour + 1) : hour;
          }
        }
        idx = Math.min(idx, (h.time ? h.time.length - 1 : 14));
        data.current = {
          temperature_2m: h.temperature_2m ? h.temperature_2m[idx] : null,
          surface_proxy: null,
          direct_normal_irradiance: h.direct_normal_irradiance ? h.direct_normal_irradiance[idx] : null,
          relative_humidity_2m: h.relative_humidity_2m ? h.relative_humidity_2m[idx] : null,
          precipitation_probability: h.precipitation_probability ? h.precipitation_probability[idx] : null,
          precipitation: h.precipitation ? h.precipitation[idx] : 0.0,
          cloud_cover: h.cloud_cover ? h.cloud_cover[idx] : null,
          wind_speed_10m: h.wind_speed_10m ? h.wind_speed_10m[idx] : null,
          wind_direction_10m: h.wind_direction_10m ? h.wind_direction_10m[idx] : null
        };
        data.isHistorical = false;
        data.isHourlyForecast = true;
        data.sessionHour = idx;
      }
      if (!Number.isFinite(data.current?.temperature_2m)) throw new DataRequestError('Метеоданные не опубликованы');
      const ts = Date.now();
      Health.recordData('meteo', ts);
      writeCache(key, data, { provider: 'meteo', receivedAt: ts, lastSuccessAt: ts });
      return data;
    } catch { /* The last usable weather report remains cached. */ }
  } else {
    try {
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,precipitation_probability,cloud_cover,wind_speed_10m,wind_direction_10m,direct_normal_irradiance&timezone=auto`;
      const report = await DataGateway.network('meteo', forecastUrl, { signal, timeout: 2000, retries: 0, priority: true });
      if (!Number.isFinite(report?.current?.temperature_2m)) throw new DataRequestError('Метеоданные не опубликованы');
      const data = { ...report };
      data.isHistorical = false;
      if (!Number.isFinite(data.current?.temperature_2m)) throw new DataRequestError('Метеоданные не опубликованы');
      const ts = Date.now();
      Health.recordData('meteo', ts);
      writeCache(key, data, { provider: 'meteo', receivedAt: ts, lastSuccessAt: ts });
      return data;
    } catch { /* The last usable weather report remains cached. */ }
  }

  if (signal?.aborted) return getOfflineSimulatedWeather();
  const saved = readCache(key) || await f1IdbStore.get(key);
  return Number.isFinite(saved?.data?.current?.temperature_2m) ? { ...saved.data, fromCache: true } : getOfflineSimulatedWeather();
}

function computeTrackTemp(weather) {
  const cur = weather?.current || {};
  const air = cur.temperature_2m !== null && cur.temperature_2m !== undefined ? cur.temperature_2m : null;
  const dni = cur.direct_normal_irradiance !== null && cur.direct_normal_irradiance !== undefined ? cur.direct_normal_irradiance : null;
  const wind = cur.wind_speed_10m !== null && cur.wind_speed_10m !== undefined ? cur.wind_speed_10m : null;

  let trackTemp = null;
  let prov = 'CALCULATED';
  let termLabel = 'Расчётная температура покрытия (Estimated Track Temp)';

  if (cur.surface_proxy !== undefined && cur.surface_proxy !== null && !isNaN(cur.surface_proxy)) {
    trackTemp = Math.round(cur.surface_proxy * 10) / 10;
    prov = 'API';
    termLabel = 'Температура грунта/поверхности (Surface Proxy)';
  } else if (air !== null) {
    const effDni = dni !== null ? dni : 400;
    const effWind = wind !== null ? wind : 10;
    trackTemp = Math.round((air + (0.022 * effDni) - (0.22 * effWind)) * 10) / 10;
    prov = 'CALCULATED';
    termLabel = 'Расчётная температура покрытия (Estimated Track Temp)';
  }

  if (weather?.isSimulated) {
    prov = 'DEMO';
    termLabel = 'Температура покрытия (Симуляция)';
  }

  return {
    air: air !== null ? Math.round(air * 10) / 10 : 'Н/Д',
    track: trackTemp !== null ? trackTemp : 'Н/Д',
    termLabel,
    dni: dni !== null ? Math.round(dni) : 'Н/Д',
    wind: wind !== null ? Math.round(wind) : 'Н/Д',
    windDir: cur.wind_direction_10m !== null && cur.wind_direction_10m !== undefined ? `${cur.wind_direction_10m}°` : 'Н/Д',
    humidity: cur.relative_humidity_2m !== null && cur.relative_humidity_2m !== undefined ? Math.round(cur.relative_humidity_2m) : 'Н/Д',
    rainProb: (cur.precipitation_probability !== null && cur.precipitation_probability !== undefined) ? `${Math.round(cur.precipitation_probability)}%` : 'Н/Д',
    precip: cur.precipitation !== null && cur.precipitation !== undefined ? cur.precipitation : 'Н/Д',
    cloud: cur.cloud_cover !== null && cur.cloud_cover !== undefined ? Math.round(cur.cloud_cover) : 'Н/Д',
    prov
  };
}

async function loadCircuitWeatherUI(lat, lon, containerId, date = null, session = 'Race', circuitId = null, sessionTime = null, signal = null) {
  const sig = signal || window._modalAbortController?.signal || null;
  if (sig?.aborted) return;
  const weather = await fetchCircuitWeather(lat, lon, date, session, circuitId, sessionTime, sig);
  if (sig?.aborted) return;
  const box = document.getElementById(containerId);
  if (!box) return;
  const w = computeTrackTemp(weather);

  const provBadge = weather.isUnavailable ? '<span class="prov-badge prov-unavail">ДАННЫЕ НЕДОСТУПНЫ</span>' :
                    weather.fromCache ? '<span class="prov-badge prov-calc">СОХРАНЁННЫЕ ДАННЫЕ</span>' :
                    w.prov === 'API' ? '<span class="prov-badge prov-api">OPEN-METEO API</span>' :
                    w.prov === 'CALCULATED' ? '<span class="prov-badge prov-calc">МОДЕЛЬ ИНСОЛЯЦИИ (CALCULATED)</span>' :
                    '<span class="prov-badge prov-demo">СИМУЛЯЦИЯ</span>';

  box.innerHTML = `
    <div class="section-header-compact">
      <h3 class="h4">${uiIcon('weather')} Метеоусловия автодрома · ${esc(w.termLabel)} ${provBadge}</h3>
      <span class="subtle" style="font-size:12px">Open-Meteo · T_track расчёт по солнечной радиации и замерам</span>
    </div>
    <div class="weather-grid">
      <div class="weather-metric">
        <span class="weather-val" style="color:var(--text-bright)">${w.air !== 'Н/Д' ? esc(w.air) + '°C' : 'Н/Д'}</span>
        <span class="weather-lbl">Воздух</span>
      </div>
      <div class="weather-metric">
        <span class="weather-val" style="color:var(--red2)">${w.track !== 'Н/Д' ? esc(w.track) + '°C' : 'Н/Д'}</span>
        <span class="weather-lbl">${esc(w.termLabel.split(' ')[0] + ' трассы')}</span>
      </div>
      <div class="weather-metric">
        <span class="weather-val" style="color:var(--cyan)">${esc(w.rainProb)}</span>
        <span class="weather-lbl">Осадки (${esc(w.precip)} мм)</span>
      </div>
    </div>
  `;
}

function renderDriverProgressionChart(driverId, canvasId, metric = 'points') {
  if (ChartLib.waiting()) return void ChartLib.then(() => renderDriverProgressionChart(driverId, canvasId, metric));
  const modalEl = document.getElementById('modal');
  const canvas = document.getElementById(canvasId);
  if (!canvas || !canvas.isConnected || (modalEl && !modalEl.classList.contains('open'))) return;

  const cleanId = (driverId || '').toLowerCase().trim();
  const canonicalId = (typeof normalizeDriverId === 'function' ? normalizeDriverId(cleanId) : cleanId) || cleanId;

  let history = DRIVER_CAREER_PROGRESSION[canonicalId] || DRIVER_CAREER_PROGRESSION[cleanId] || [];
  history = [...history];

  const curSeason = state.season;
  if (curSeason >= 2025) {
    const curBundle = Object.values(state.pageData).find(x => x?.season === curSeason && x.b?.drivers)?.b;
    const curDriver = curBundle?.drivers?.find(d => {
      const did = (d.Driver?.driverId || '').toLowerCase();
      const dCanon = typeof normalizeDriverId === 'function' ? normalizeDriverId(did) : did;
      return dCanon === canonicalId || did === canonicalId || did === cleanId;
    });
    if (curDriver && !history.some(h => h.season === curSeason)) {
      history.push({
        season: curSeason,
        pos: curDriver.position ? Number(curDriver.position) : null,
        pts: curDriver.points !== undefined ? parseFloat(curDriver.points) : null,
        wins: curDriver.wins !== undefined ? Number(curDriver.wins) : null,
        team: curDriver.Constructors?.[0]?.name || ''
      });
    }
  }

  history.sort((a, b) => a.season - b.season);

  if (history.length < 2) {
    const parent = canvas.parentElement;
    if (parent) {
      parent.innerHTML = '<div class="subtle" style="text-align:center;padding:16px;">Пилот выступает менее 2 сезонов в F1 — сравнительная карьерная динамика формируется.</div>';
    }
    return;
  }

  const labels = history.map(h => String(h.season));
  const dataPoints = history.map(h => {
    if (h.pos === null || h.pos === undefined) return null;
    if (metric === 'position') return h.pos;
    if (metric === 'wins') return h.wins;
    return h.pts;
  });

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const tickColor = isLight ? '#566173' : '#8d98a7';
  const gridColor = isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.08)';
  const isPos = metric === 'position';

  drawChart(canvasId, 'line', labels, [{
    label: isPos ? 'Место в чемпионате' : metric === 'wins' ? 'Побед за сезон' : 'Очки за сезон',
    data: dataPoints,
    borderColor: '#e10600',
    backgroundColor: 'rgba(225, 6, 0, 0.15)',
    fill: !isPos,
    spanGaps: false,
    tension: 0.35,
    pointRadius: 5,
    pointBackgroundColor: '#fff',
    pointBorderColor: '#e10600',
    pointBorderWidth: 2
  }], {
    scales: {
      y: {
        reverse: isPos,
        beginAtZero: !isPos,
        ticks: {
          stepSize: isPos ? 1 : undefined,
          color: tickColor
        },
        grid: { color: gridColor }
      },
      x: {
        ticks: { color: tickColor },
        grid: { display: false }
      }
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            if (ctx.raw === null || ctx.raw === undefined) {
              return 'Вне чемпионата F1 (NO F1 SEASON / Sabbatical)';
            }
            return isPos ? 'P' + ctx.raw + ' в Личном зачете' : ctx.raw + (metric === 'wins' ? ' побед' : ' очков');
          }
        }
      }
    }
  });
}

async function loadOpenF1StintsBySessionKey(sessionKey) {
  if (!sessionKey) return null;
  const rows = await openF1Get(`stints?session_key=${sessionKey}`, null, { signal: window._modalAbortController?.signal });
  if (!rows.length) return null;
  const byNumber = {};
  rows.forEach(st => { (byNumber[st.driver_number] = byNumber[st.driver_number] || []).push(st); });
  Object.keys(byNumber).forEach(num => {
    const merged = [];
    byNumber[num].sort((a, b) => a.stint_number - b.stint_number).forEach(st => {
      const prev = merged[merged.length - 1];
      const prevLen = prev && prev.lap_end ? prev.lap_end - prev.lap_start + 1 : null;
      if (prev && prev.compound === st.compound && prevLen !== null &&
          Number(st.tyre_age_at_start) === Number(prev.tyre_age_at_start) + prevLen) {
        prev.lap_end = st.lap_end;
      } else {
        merged.push({ ...st });
      }
    });
    merged.forEach((st, i) => { st.stint_number = i + 1; });
    byNumber[num] = merged;
  });
  return byNumber;
}

async function loadOpenF1Stints(season, race) {
  const session = await findOpenF1Session(season, race, 'Race', { signal: window._modalAbortController?.signal });
  if (!session) return null;
  return loadOpenF1StintsBySessionKey(session.session_key);
}

async function loadOpenF1Weather(season, race) {
  const signal = window._modalAbortController?.signal;
  const session = await findOpenF1Session(season, race, 'Race', { signal });
  if (!session) return null;
  const rows = await openF1Get(`weather?session_key=${session.session_key}`, null, { signal, season });
  if (!rows.length) return null;
  const stat = key => {
    const v = rows.map(r => Number(r[key])).filter(Number.isFinite);
    return v.length ? { min: Math.min(...v), max: Math.max(...v), avg: v.reduce((a, b) => a + b, 0) / v.length } : null;
  };
  return {
    air: stat('air_temperature'),
    track: stat('track_temperature'),
    humidity: stat('humidity'),
    wind: stat('wind_speed'),
    rain: rows.some(r => Number(r.rainfall) > 0)
  };
}

async function renderRaceWeather(season, race, containerId) {
  const box = document.getElementById(containerId);
  if (!box) return;
  let w = null;
  try { w = await loadOpenF1Weather(season, race); } catch {}
  if (!box.isConnected) return;
  if (!w) {
    const loc = race.Circuit?.Location || {};
    if (loc.lat && loc.long) loadCircuitWeatherUI(Number(loc.lat), Number(loc.long), containerId, race.date, 'Race', race.Circuit?.circuitId, race.time);
    else box.innerHTML = '';
    return;
  }
  const range = (s, unit) => s ? `${s.min.toFixed(0)}–${s.max.toFixed(0)}${unit}` : 'Н/Д';
  box.innerHTML = `
    <div class="section-header-compact">
      <h3 class="h4">${uiIcon('weather')} Погода во время гонки</h3>
      <span class="subtle" style="font-size:12px">Замеры на трассе · OpenF1</span>
    </div>
    <div class="weather-grid">
      <div class="weather-metric"><span class="weather-val">${w.air ? w.air.avg.toFixed(1) + '°C' : 'Н/Д'}</span><span class="weather-lbl">Воздух (${range(w.air, '°')})</span></div>
      <div class="weather-metric"><span class="weather-val" style="color:var(--red2)">${w.track ? w.track.avg.toFixed(1) + '°C' : 'Н/Д'}</span><span class="weather-lbl">Асфальт (${range(w.track, '°')})</span></div>
      <div class="weather-metric"><span class="weather-val" style="color:var(--cyan)">${w.rain ? 'Был дождь' : 'Сухо'}</span><span class="weather-lbl">Осадки</span></div>
      <div class="weather-metric"><span class="weather-val">${w.humidity ? w.humidity.avg.toFixed(0) + '%' : 'Н/Д'}</span><span class="weather-lbl">Влажность</span></div>
      <div class="weather-metric"><span class="weather-val">${w.wind ? w.wind.avg.toFixed(1) + ' м/с' : 'Н/Д'}</span><span class="weather-lbl">Ветер</span></div>
    </div>`;
}

function parseLapTimeToSeconds(strOrNum) {
  if (strOrNum === null || strOrNum === undefined || strOrNum === '') return null;
  if (typeof strOrNum === 'number') return Number.isFinite(strOrNum) && strOrNum > 0 ? strOrNum : null;
  const s = String(strOrNum).trim();
  const m = s.match(/^(?:(\d+):)?(\d+(?:\.\d+)?)$/);
  if (!m) return null;
  const mins = m[1] ? Number(m[1]) : 0;
  const secs = Number(m[2]);
  const total = mins * 60 + secs;
  return Number.isFinite(total) && total > 0 ? total : null;
}

function formatSecondsToLapTime(sec) {
  const n = Number(sec);
  if (!Number.isFinite(n) || n <= 0) return '—';
  const mins = Math.floor(n / 60);
  const rem = (n - mins * 60).toFixed(3).padStart(6, '0');
  return mins > 0 ? `${mins}:${rem}` : `${rem}с`;
}

function calcMedianLapTime(values = []) {
  const clean = (values || []).map(Number).filter(v => Number.isFinite(v) && v > 20 && v < 300).sort((a, b) => a - b);
  if (!clean.length) return null;
  const mid = Math.floor(clean.length / 2);
  return clean.length % 2 !== 0 ? clean[mid] : (clean[mid - 1] + clean[mid]) / 2;
}

function hexToRgba(hex, alpha = 0.2) {
  const s = String(hex || '').trim();
  if (s.startsWith('rgba(')) {
    return s.replace(/[\d.]+\)$/, `${alpha})`);
  }
  if (s.startsWith('rgb(')) {
    return s.replace(/^rgb\(/, 'rgba(').replace(/\)$/, `, ${alpha})`);
  }
  const clean = s.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean.padEnd(6, '8').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(136, 136, 136, ${alpha})`;
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
}

function buildRaceControlZones(raceControl = [], totalLaps = 60) {
  const zones = [];
  (raceControl || []).forEach(ev => {
    const type = ev.rcCategory || (ev.type === 'SAFETY_CAR' ? 'SC' : ev.type === 'VSC' ? 'VSC' : ev.type === 'RED_FLAG' ? 'RED' : null);
    if (!type) return;
    const startLap = Number(ev.lap) || 1;
    const endLap = Math.min(totalLaps || startLap + 2, Number(ev.endLap) || (type === 'RED' ? startLap + 1 : startLap + 2));
    zones.push({
      type,
      startLap,
      endLap: Math.max(startLap, endLap),
      label: type === 'SC' ? 'Safety Car' : type === 'VSC' ? 'Virtual Safety Car' : 'Red Flag'
    });
  });
  return zones;
}

function computeTeammateStintDelta(results = [], adaptedStrategy = null, season = null, openF1Stints = null, lapsModel = null) {
  const yr = Number(season) || Number(lapsModel?.season) || CURRENT_SEASON;
  const series = lapsModel?.series || [];
  const hasLapTimes = series.some(s => Array.isArray(s.lapDurations) && s.lapDurations.some(v => Number.isFinite(v) && v > 0));
  if (!hasLapTimes) {
    return { status: 'NO_DATA', season: yr, teams: [] };
  }

  const scLaps = new Set();
  (lapsModel?.raceControlZones || []).forEach(z => {
    for (let l = z.startLap; l <= z.endLap; l++) scLaps.add(l);
  });

  const seriesByDriverId = {};
  const seriesByNumber = {};
  series.forEach(s => {
    if (s.driverId) seriesByDriverId[s.driverId] = s;
    if (s.number) seriesByNumber[Number(s.number)] = s;
  });

  const byTeam = {};
  (results || []).forEach(r => {
    const tName = r.Constructor?.name || 'Команда';
    const tId = r.Constructor?.constructorId || tName;
    if (!byTeam[tId]) byTeam[tId] = { id: tId, name: tName, color: teamColor(tName), drivers: [] };
    byTeam[tId].drivers.push(r);
  });

  const teamsOut = [];
  Object.values(byTeam).forEach(team => {
    if (team.drivers.length < 2) return;
    const [dA, dB] = team.drivers;
    const sA = seriesByDriverId[dA.Driver?.driverId] || seriesByNumber[Number(dA.number)];
    const sB = seriesByDriverId[dB.Driver?.driverId] || seriesByNumber[Number(dB.number)];
    if (!sA || !sB) return;

    const rawStintsMap = (openF1Stints && typeof openF1Stints === 'object') ? openF1Stints : (lapsModel?.stintsMap && typeof lapsModel.stintsMap === 'object' ? lapsModel.stintsMap : null);
    const resolveDriverStints = (drvRes, drvSeries) => {
      const did = drvRes.Driver?.driverId;
      if (adaptedStrategy?.[did]?.stints?.length) return adaptedStrategy[did].stints;
      if (Array.isArray(drvSeries.stints) && drvSeries.stints.length) return drvSeries.stints;
      const num = Number(drvRes.number || drvSeries.number);
      const rawList = rawStintsMap ? (rawStintsMap[num] || rawStintsMap[String(num)] || rawStintsMap[did]) : null;
      if (Array.isArray(rawList) && rawList.length) {
        const maxLap = Math.max(1, (drvSeries.data?.length || 1) - 1);
        return rawList.map((st, idx) => ({
          stintNumber: Number(st.stintNumber || st.stint_number) || (idx + 1),
          startLap: Number(st.startLap || st.lap_start) || 1,
          endLap: Number(st.endLap || st.lap_end) || maxLap,
          compound: (st.compound && st.compound !== 'UNKNOWN' ? String(st.compound).toUpperCase() : 'UNAVAILABLE')
        }));
      }
      return [{ stintNumber: 1, startLap: 1, endLap: Math.max(1, (drvSeries.data?.length || 1) - 1), compound: 'UNAVAILABLE' }];
    };
    const stintsA = resolveDriverStints(dA, sA);
    const stintsB = resolveDriverStints(dB, sB);
    const maxStints = Math.max(stintsA.length, stintsB.length);
    const stintComparisons = [];

    const calcDriverStintMedian = (drvSeries, stint) => {
      if (!stint || !drvSeries?.lapDurations) return null;
      const pitSet = new Set(drvSeries.pitOutLaps || []);
      (drvSeries.pitEvents || []).forEach(p => { pitSet.add(p.lap); pitSet.add(p.lap + 1); });
      const clean = [];
      for (let lap = stint.startLap; lap <= stint.endLap; lap++) {
        if (lap === 1 && stint.endLap - stint.startLap >= 3) continue;
        if (scLaps.has(lap) || pitSet.has(lap)) continue;
        const dur = drvSeries.lapDurations[lap];
        if (Number.isFinite(dur) && dur > 20) clean.push(dur);
      }
      return {
        median: calcMedianLapTime(clean),
        lapsCount: clean.length,
        compound: stint.compound || 'UNAVAILABLE'
      };
    };

    for (let idx = 0; idx < maxStints; idx++) {
      const mA = calcDriverStintMedian(sA, stintsA[idx]);
      const mB = calcDriverStintMedian(sB, stintsB[idx]);
      if (!mA?.median && !mB?.median) continue;
      const delta = (mA?.median && mB?.median) ? (mA.median - mB.median) : null;
      stintComparisons.push({
        stintNumber: idx + 1,
        compoundA: mA?.compound || 'UNAVAILABLE',
        compoundB: mB?.compound || 'UNAVAILABLE',
        medianA: mA?.median || null,
        medianB: mB?.median || null,
        delta,
        faster: delta !== null ? (delta < 0 ? sA.acronym || driverName(dA.Driver) : delta > 0 ? sB.acronym || driverName(dB.Driver) : 'Равно') : null
      });
    }

    if (stintComparisons.length) {
      teamsOut.push({
        teamId: team.id,
        teamName: team.name,
        color: team.color,
        driverA: { id: dA.Driver?.driverId, code: sA.acronym || dA.Driver?.code || dA.Driver?.familyName, name: driverName(dA.Driver) },
        driverB: { id: dB.Driver?.driverId, code: sB.acronym || dB.Driver?.code || dB.Driver?.familyName, name: driverName(dB.Driver) },
        stints: stintComparisons
      });
    }
  });

  if (!teamsOut.length) {
    return { status: 'NO_DATA', season: yr, teams: [] };
  }
  return { status: 'OK', season: yr, teams: teamsOut };
}

function renderTeammateStintDeltaHtml(results = [], adaptedStrategy = null, season = null, openF1Stints = null, lapsModel = null) {
  const deltaModel = computeTeammateStintDelta(results, adaptedStrategy, season, openF1Stints, lapsModel);
  if (deltaModel.status !== 'OK' || !deltaModel.teams.length) {
    return `
      <div class="teammate-stint-section" id="teammateStintDelta" data-status="NO_DATA">
        <div class="section-header-compact">
          <h3 class="h4">${uiIcon('timer')} Сравнение темпа напарников по стинтам (Teammate Stint Delta)</h3>
          <span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span>
        </div>
        <div class="note-nodata">Нет данных по кругам <button type="button" class="info-tip" aria-label="Почему нет данных" aria-expanded="false"><span aria-hidden="true">i</span></button><span class="info-tip-body" hidden>Покруговые времена для расчёта медианного гоночного темпа напарников (без кругов SC/VSC и выезда из боксов) отсутствуют в протоколах данного этапа.</span></div>
      </div>`;
  }

  return `
    <div class="teammate-stint-section" id="teammateStintDelta" data-status="OK">
      <div class="section-header-compact">
        <h3 class="h4">${uiIcon('timer')} Сравнение темпа напарников по стинтам (Teammate Stint Delta)</h3>
        <span class="subtle" style="font-size:12px">Медианный темп на комплекте шин · без кругов SC/VSC и пит-выездов</span>
      </div>
      <div class="teammate-stint-grid">
        ${deltaModel.teams.map(t => `
          <div class="tm-stint-card" style="--tm-color:${t.color}">
            <div class="tm-stint-head">
              <span>${esc(t.teamName)}</span>
              <span class="subtle" style="font-size:12px">${esc(t.driverA.code)} vs ${esc(t.driverB.code)}</span>
            </div>
            ${t.stints.map(st => {
              const tA = st.medianA ? formatSecondsToLapTime(st.medianA) : 'Нет данных';
              const tB = st.medianB ? formatSecondsToLapTime(st.medianB) : 'Нет данных';
              const dStr = st.delta !== null
                ? `${st.faster}: &minus;${Math.abs(st.delta).toFixed(3)}с`
                : 'Н/Д';
              return `
                <div class="tm-stint-row">
                  <b>Stint ${st.stintNumber}</b>
                  <span>${esc(t.driverA.code)}: <b>${tA}</b> · ${esc(t.driverB.code)}: <b>${tB}</b></span>
                  <span class="tm-stint-delta-badge">${dStr}</span>
                </div>`;
            }).join('')}
          </div>
        `).join('')}
      </div>
    </div>`;
}

async function loadLapPositions(season, race, results = null, pitStops = null, raceControl = null, stints = null) {
  const targetSeason = Number(season) || state.season;
  let raceObj = (race && typeof race === 'object') ? race : null;
  const round = raceObj ? raceObj.round : race;

  if (!raceObj && round) {
    const snapSeason = readSnapshot(`${targetSeason}.json`);
    if (snapSeason?.data) {
      raceObj = readRaces(snapSeason.data).find(x => String(x.round) === String(round)) || null;
    }
    if (!raceObj) raceObj = { season: targetSeason, round };
  }
  if (!results && round) {
    const rSnap = readCache(`${targetSeason}/${round}/results.json`, { allowStale: true }) || readSnapshot(`${targetSeason}/${round}/results.json`);
    if (rSnap?.data) results = readRaces(rSnap.data)[0]?.Results || [];
  }
  if (!pitStops && round) {
    const pSnap = readCache(`${targetSeason}/${round}/pitstops.json`, { allowStale: true }) || readSnapshot(`${targetSeason}/${round}/pitstops.json`);
    if (pSnap?.data) pitStops = readRaces(pSnap.data)[0]?.PitStops || [];
  }

  const resultByNumber = {};
  const resultById = {};
  (results || []).forEach(r => {
    if (r.number) resultByNumber[Number(r.number)] = r;
    if (r.Driver?.driverId) resultById[r.Driver.driverId] = r;
  });
  let totalLaps = Math.max(...(results || []).map(r => Number(r.laps) || 0), 0);

  const pitsByDriverId = {};
  (pitStops || []).forEach(ps => {
    const did = ps.driverId;
    if (!pitsByDriverId[did]) pitsByDriverId[did] = [];
    pitsByDriverId[did].push({
      lap: Number(ps.lap) || 0,
      stop: Number(ps.stop) || 1,
      duration: ps.duration || null,
      compound: ps.compound || null
    });
  });

  if (targetSeason >= OPENF1_FIRST_SEASON && raceObj?.date) {
    try {
      const session = await findOpenF1Session(targetSeason, raceObj);
      if (session) {
        const key = session.session_key;
        const laps = await openF1Get(`laps?session_key=${key}`, l => ({
          driver_number: l.driver_number,
          lap_number: l.lap_number,
          date_start: l.date_start,
          lap_duration: l.lap_duration,
          is_pit_out_lap: l.is_pit_out_lap
        }));
        const positions = laps.length
          ? await openF1Get(`position?session_key=${key}`, x => ({ driver_number: x.driver_number, date: x.date, position: x.position }))
          : [];
        const drivers = (laps.length && positions.length)
          ? await openF1Get(`drivers?session_key=${key}`, d => ({ driver_number: d.driver_number, name_acronym: d.name_acronym, broadcast_name: d.broadcast_name, full_name: d.full_name, team_name: d.team_name, team_colour: d.team_colour }))
          : [];

        if (laps.length && positions.length) {
          const awaitedStints = (stints && typeof stints.then === 'function')
            ? await stints.catch(() => null)
            : stints;
          const resolvedStints = (awaitedStints && typeof awaitedStints === 'object' && !awaitedStints.error)
            ? awaitedStints
            : await loadOpenF1StintsBySessionKey(key).catch(() => null);
          const stintsMap = (resolvedStints && typeof resolvedStints === 'object' && !resolvedStints.error) ? resolvedStints : {};
          const rcEvents = (raceControl && raceControl.length)
            ? raceControl
            : ((await loadRaceControlEvents(targetSeason, raceObj).then(r => r.events).catch(() => [])) || []);

          const posByDriver = {};
          positions.forEach(p => { (posByDriver[p.driver_number] = posByDriver[p.driver_number] || []).push(p); });
          Object.values(posByDriver).forEach(list => list.sort((a, b) => Date.parse(a.date) - Date.parse(b.date)));

          const lapsByDriver = {};
          laps.forEach(l => {
            (lapsByDriver[l.driver_number] = lapsByDriver[l.driver_number] || {})[l.lap_number] = l;
            if (Number(l.lap_number) > totalLaps) totalLaps = Number(l.lap_number);
          });

          const series = drivers.map(d => {
            const num = d.driver_number;
            const res = resultByNumber[num];
            const did = res?.Driver?.driverId || String(d.name_acronym || num).toLowerCase();
            const plist = posByDriver[num] || [];
            const lapMap = lapsByDriver[num] || {};
            const completed = res ? Number(res.laps) || 0 : Math.max(0, ...Object.keys(lapMap).map(Number));
            const posAt = t => {
              let pos = null;
              for (const p of plist) { if (Date.parse(p.date) <= t) pos = p.position; else break; }
              return pos;
            };
            const data = [];
            const lapTimes = [null];
            const lapDurations = [null];
            const cumSeconds = [0];
            const pitOutLaps = [];
            const grid = res && Number(res.grid) > 0 ? Number(res.grid) : null;
            data.push(grid);

            let runningTotal = 0;
            for (let lap = 1; lap <= completed; lap++) {
              const curLap = lapMap[lap];
              const next = lapMap[lap + 1];
              if (lap === completed && res && Number(res.position)) data.push(Number(res.position));
              else if (next?.date_start) data.push(posAt(Date.parse(next.date_start)));
              else data.push(null);

              const dur = parseLapTimeToSeconds(curLap?.lap_duration);
              lapDurations.push(dur);
              lapTimes.push(dur ? formatSecondsToLapTime(dur) : '—');
              if (dur) runningTotal += dur;
              cumSeconds.push(runningTotal > 0 ? runningTotal : null);
              if (curLap?.is_pit_out_lap) pitOutLaps.push(lap);
            }

            const dStints = stintsMap[num] || [];
            const rawPits = pitsByDriverId[did] || [];
            const pitEvents = rawPits.map(p => {
              const nextStint = dStints.find(st => Math.abs((Number(st.lap_start) || 0) - p.lap) <= 2 && Number(st.stint_number) > 1);
              return {
                lap: p.lap,
                duration: p.duration,
                compound: nextStint?.compound || p.compound || 'MEDIUM'
              };
            });
            if (!pitEvents.length && dStints.length > 1) {
              dStints.slice(1).forEach(st => {
                if (st.lap_start > 1) {
                  pitEvents.push({ lap: Number(st.lap_start) - 1, duration: null, compound: st.compound || 'MEDIUM' });
                }
              });
            }

            return {
              number: num,
              driverId: did,
              acronym: d.name_acronym || res?.Driver?.code || String(num),
              name: res ? driverName(res.Driver) : (d.full_name || d.name_acronym),
              colour: d.team_colour ? `#${String(d.team_colour).replace(/^#/, '')}` : (res ? teamColor(res.Constructor?.name) : '#888888'),
              team: res?.Constructor?.name || d.team_name || '—',
              finish: res ? Number(res.position) : 99,
              data,
              lapTimes,
              lapDurations,
              cumSeconds,
              pitOutLaps,
              pitEvents,
              stints: dStints.map((st, idx) => ({
                stintNumber: Number(st.stint_number) || (idx + 1),
                startLap: Number(st.lap_start) || 1,
                endLap: Number(st.lap_end) || completed || totalLaps || 1,
                compound: (st.compound && st.compound !== 'UNKNOWN' ? String(st.compound).toUpperCase() : 'UNAVAILABLE')
              }))
            };
          }).filter(s => s.data.some(v => v !== null)).sort((a, b) => a.finish - b.finish);

          const maxLen = Math.max(0, ...series.map(s => s.data.length));
          series.forEach(s => { s.gaps = new Array(maxLen).fill('—'); s.gaps[0] = s.data[0] === 1 ? 'Поул (P1)' : (s.data[0] ? `Старт P${s.data[0]}` : '—'); });
          for (let lap = 1; lap < maxLen; lap++) {
            const leader = series.find(s => s.data[lap] === 1);
            const leaderCum = leader?.cumSeconds?.[lap] || null;
            series.forEach(s => {
              if (s.data[lap] === 1) s.gaps[lap] = 'Лидер';
              else if (leaderCum && s.cumSeconds?.[lap] && s.cumSeconds[lap] >= leaderCum) {
                s.gaps[lap] = `+${(s.cumSeconds[lap] - leaderCum).toFixed(3)}с`;
              } else if (s.data[lap]) {
                s.gaps[lap] = `P${s.data[lap]}`;
              }
            });
          }

          return {
            season: targetSeason,
            round,
            totalLaps: totalLaps || (maxLen - 1),
            series,
            stintsMap,
            raceControlZones: buildRaceControlZones(rcEvents, totalLaps || (maxLen - 1)),
            source: 'OpenF1 (position + laps)'
          };
        }
      }
    } catch (e) {
      console.warn('OpenF1 loadLapPositions fallback check:', e);
    }
  }

  if (round) {
    try {
      const lapsPath = `${targetSeason}/${round}/laps.json`;
      let lapsRes = readCache(lapsPath, { allowStale: true }) || readSnapshot(lapsPath);
      if (!lapsRes && typeof f1IdbStore !== 'undefined' && f1IdbStore.get) {
        lapsRes = await f1IdbStore.get(lapsPath);
      }
      if (!lapsRes && typeof navigator !== 'undefined' && navigator.onLine !== false) {
        lapsRes = await request(`${lapsPath}?limit=2000`, { priority: false }).catch(() => null);
      }
      const jolpicaLaps = lapsRes?.data ? (readRaces(lapsRes.data)[0]?.Laps || lapsRes.data?.Laps || []) : [];
      if (Array.isArray(jolpicaLaps) && jolpicaLaps.length > 0) {
        const driverIds = new Set();
        (results || []).forEach(r => { if (r.Driver?.driverId) driverIds.add(r.Driver.driverId); });
        jolpicaLaps.forEach(l => (l.Timings || []).forEach(t => { if (t.driverId) driverIds.add(t.driverId); }));

        const maxLapNum = Math.max(totalLaps, ...jolpicaLaps.map(l => Number(l.number) || 0));
        const timingByDriverLap = {};
        jolpicaLaps.forEach(l => {
          const lNum = Number(l.number);
          (l.Timings || []).forEach(t => {
            if (!timingByDriverLap[t.driverId]) timingByDriverLap[t.driverId] = {};
            timingByDriverLap[t.driverId][lNum] = {
              position: Number(t.position) || null,
              time: t.time || null,
              seconds: parseLapTimeToSeconds(t.time)
            };
          });
        });

        const series = Array.from(driverIds).map((did, idx) => {
          const res = resultById[did];
          const tMap = timingByDriverLap[did] || {};
          const completed = res ? (Number(res.laps) || maxLapNum) : Math.max(0, ...Object.keys(tMap).map(Number));
          const data = [res && Number(res.grid) > 0 ? Number(res.grid) : null];
          const lapTimes = [null];
          const lapDurations = [null];
          const cumSeconds = [0];
          let running = 0;

          for (let lap = 1; lap <= completed; lap++) {
            const entry = tMap[lap];
            data.push(entry?.position ?? (lap === completed && res ? Number(res.position) : null));
            lapTimes.push(entry?.time || '—');
            lapDurations.push(entry?.seconds || null);
            if (entry?.seconds) running += entry.seconds;
            cumSeconds.push(running > 0 ? running : null);
          }

          const rawPits = pitsByDriverId[did] || [];
          const pitEvents = rawPits.map(p => ({
            lap: p.lap,
            duration: p.duration,
            compound: p.compound || 'MEDIUM'
          }));

          return {
            number: Number(res?.number) || (idx + 1),
            driverId: did,
            acronym: res?.Driver?.code || did.slice(0, 3).toUpperCase(),
            name: res ? driverName(res.Driver) : did,
            colour: res ? teamColor(res.Constructor?.name) : '#e10600',
            team: res?.Constructor?.name || '—',
            finish: res ? Number(res.position) : 99,
            data,
            lapTimes,
            lapDurations,
            cumSeconds,
            pitOutLaps: pitEvents.map(p => p.lap + 1),
            pitEvents
          };
        }).filter(s => s.data.some(v => v !== null)).sort((a, b) => a.finish - b.finish);

        const maxLen = Math.max(0, ...series.map(s => s.data.length));
        series.forEach(s => { s.gaps = new Array(maxLen).fill('—'); s.gaps[0] = s.data[0] === 1 ? 'Поул (P1)' : (s.data[0] ? `Старт P${s.data[0]}` : '—'); });
        for (let lap = 1; lap < maxLen; lap++) {
          const leader = series.find(s => s.data[lap] === 1);
          const leaderCum = leader?.cumSeconds?.[lap] || null;
          series.forEach(s => {
            if (s.data[lap] === 1) s.gaps[lap] = 'Лидер';
            else if (leaderCum && s.cumSeconds?.[lap] && s.cumSeconds[lap] >= leaderCum) {
              s.gaps[lap] = `+${(s.cumSeconds[lap] - leaderCum).toFixed(3)}с`;
            } else if (s.data[lap]) {
              s.gaps[lap] = `P${s.data[lap]}`;
            }
          });
        }

        return {
          season: targetSeason,
          round,
          totalLaps: maxLapNum,
          series,
          raceControlZones: buildRaceControlZones(raceControl || [], maxLapNum),
          source: 'Jolpica F1 (laps.json)'
        };
      }
    } catch (e) {
      console.warn('Jolpica laps.json lookup notice:', e);
    }
  }

  return null;
}

function renderPositionsChart(containerId, model) {
  const box = document.getElementById(containerId);
  if (!box) return;
  if (ChartLib.waiting()) return void ChartLib.then(() => {
    if (box.isConnected) renderPositionsChart(containerId, model);
  });
  if (state.charts['positionsChart']) {
    try { state.charts['positionsChart'].stop?.(); state.charts['positionsChart'].destroy(); } catch {}
    delete state.charts['positionsChart'];
  }
  const oldCanvas = document.getElementById('positionsChart');
  if (oldCanvas && window.Chart && typeof Chart.getChart === 'function') {
    try { Chart.getChart(oldCanvas)?.destroy(); } catch {}
  }

  if (!model || !Array.isArray(model.series) || !model.series.length) {
    box.innerHTML = '<div class="empty" data-status="NO_DATA"><span class="prov-badge prov-unavail">НЕТ ДАННЫХ</span><p style="margin:6px 0 0">Покруговые позиции публикуются OpenF1 (с 2023 г.) и в протоколах Jolpica (laps.json).</p></div>';
    return;
  }

  const rcZones = Array.isArray(model.raceControlZones) ? model.raceControlZones : [];
  const rcBadgesHtml = rcZones.length
    ? rcZones.map(z => `<span class="lap-rc-pill ${z.type.toLowerCase()}" data-rc-band="${esc(z.type)}">${uiIcon('flag')} ${esc(z.label)}: кр. ${z.startLap}–${z.endLap}</span>`).join('')
    : '<span class="subtle" style="font-size:12px">Периодов SC / VSC / Red Flag не зафиксировано</span>';

  const seenTeams = {};
  box.innerHTML = `
    <div class="section-header-compact" style="margin-bottom:6px">
      <h3 class="h4" style="margin:0">${uiIcon('chart')} Динамика позиций по кругам (Lap-by-Lap Position Chart)</h3>
      <span class="subtle" style="font-size:12px">Источник: ${esc(model.source || 'OpenF1 / Jolpica')}</span>
    </div>
    <p class="subtle" style="font-size:12px;margin:0 0 8px">Позиция каждого пилота от старта (0) до финиша (1..${model.totalLaps || (Math.max(...model.series.map(s => s.data.length)) - 1)} кр.). Наведите или нажмите на пилота, чтобы подсветить его траекторию.</p>
    <div class="lap-rc-bar" id="lapRcLegend" aria-label="Периоды дирекции гонки и пит-стопы">
      ${rcBadgesHtml}
      <span class="lap-rc-pill" title="Метки пит-стопов на графике">${uiIcon('tyre')} Пит-стопы (S / M / H / I / W)</span>
    </div>
    <div class="chart-box tall"><canvas id="positionsChart" role="img" aria-label="Позиции пилотов по кругам"></canvas></div>
    <div class="pos-legend" id="positionsLegend" role="group" aria-label="Выбор пилота на графике кругов">
      ${model.series.map((s, i) => `<button type="button" class="pos-chip" data-idx="${i}" data-driver="${esc(s.driverId || s.acronym || s.name)}" style="--chip:${s.colour}">${esc(s.acronym || s.name)}</button>`).join('')}
    </div>`;

  const maxDataLen = Math.max(...model.series.map(s => (s.data || []).length));
  const labels = Array.from({ length: maxDataLen }, (_, i) => i);

  let activeDriverIdx = null;
  let pinnedDriverIdx = null;

  const datasets = model.series.map((s, idx) => {
    const second = seenTeams[s.team] = (seenTeams[s.team] || 0) + 1;
    const pitLapSet = new Set((s.pitEvents || []).map(p => Number(p.lap)));
    return {
      label: s.acronym || s.name,
      fullName: s.name || s.acronym,
      driverId: s.driverId || s.acronym,
      baseColor: s.colour || '#e10600',
      dimColor: hexToRgba(s.colour || '#e10600', 0.2),
      data: s.data,
      lapTimes: s.lapTimes || [],
      gaps: s.gaps || [],
      pitEvents: s.pitEvents || [],
      borderColor: s.colour || '#e10600',
      backgroundColor: s.colour || '#e10600',
      borderDash: second > 1 ? [5, 4] : [],
      borderWidth: 2.2,
      pointRadius: ctx => pitLapSet.has(ctx.dataIndex) ? 5 : 0,
      pointHoverRadius: 6,
      tension: 0.22,
      spanGaps: true
    };
  });

  const rcAndPitOverlayPlugin = {
    id: 'rcAndPitOverlay',
    beforeDatasetsDraw(chart) {
      if (!rcZones.length) return;
      const { ctx, chartArea, scales: { x } } = chart;
      if (!chartArea || !x) return;
      ctx.save();
      rcZones.forEach(z => {
        const x1 = x.getPixelForValue(Math.max(0, z.startLap - 0.4));
        const x2 = x.getPixelForValue(z.endLap + 0.4);
        const left = Math.max(chartArea.left, Math.min(x1, x2));
        const right = Math.min(chartArea.right, Math.max(x1, x2, left + 6));
        ctx.fillStyle = z.type === 'RED'
          ? 'rgba(255, 69, 58, 0.20)'
          : z.type === 'VSC'
            ? 'rgba(255, 159, 10, 0.16)'
            : 'rgba(255, 214, 10, 0.16)';
        ctx.fillRect(left, chartArea.top, right - left, chartArea.bottom - chartArea.top);
        ctx.fillStyle = z.type === 'RED' ? '#ff453a' : z.type === 'VSC' ? '#ff9f0a' : '#ffd60a';
        ctx.font = '700 9px "Oxanium", sans-serif';
        ctx.fillText(z.type, left + 3, chartArea.top + 11);
      });
      ctx.restore();
    },
    afterDatasetsDraw(chart) {
      const { ctx, scales: { x, y } } = chart;
      if (!x || !y) return;
      const compoundColors = {
        SOFT: '#e10600', S: '#e10600',
        MEDIUM: '#ffd000', M: '#ffd000',
        HARD: '#f0f0f0', H: '#f0f0f0',
        INTERMEDIATE: '#27c281', I: '#27c281',
        WET: '#1b66e0', W: '#1b66e0'
      };
      ctx.save();
      chart.data.datasets.forEach((ds, dsIdx) => {
        if (!Array.isArray(ds.pitEvents) || !ds.pitEvents.length) return;
        const isDimmed = activeDriverIdx !== null && activeDriverIdx !== dsIdx;
        ctx.globalAlpha = isDimmed ? 0.2 : 1.0;
        ds.pitEvents.forEach(pe => {
          const lap = Number(pe.lap);
          const pos = ds.data?.[lap];
          if (!Number.isFinite(lap) || !Number.isFinite(pos)) return;
          const px = x.getPixelForValue(lap);
          const py = y.getPixelForValue(pos);
          if (!Number.isFinite(px) || !Number.isFinite(py)) return;
          const compKey = String(pe.compound || 'M').toUpperCase();
          const cCol = compoundColors[compKey] || '#ffd000';
          const shortL = compKey[0] || 'P';
          ctx.beginPath();
          ctx.arc(px, py, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = '#0b0d10';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = cCol;
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.font = '800 7px "Inter", sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(shortL, px, py + 0.5);
        });
      });
      ctx.restore();
    }
  };

  const canvasEl = document.getElementById('positionsChart');
  const chart = new Chart(canvasEl, {
    type: 'line',
    data: { labels, datasets },
    plugins: [rcAndPitOverlayPlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: chartAnimation(),
      interaction: { mode: 'nearest', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: items => {
              const lap = Number(items[0]?.label || 0);
              return lap === 0 ? 'Старт (решётка)' : `Круг ${lap}`;
            },
            label: item => {
              const ds = item.dataset;
              const lap = item.dataIndex;
              const pos = item.raw;
              const gap = ds.gaps?.[lap] || (pos === 1 ? 'Лидер' : '—');
              const lTime = ds.lapTimes?.[lap] || '—';
              const pit = (ds.pitEvents || []).find(p => Number(p.lap) === lap);
              const pitNote = pit ? ` · Пит-стоп (${pit.compound || 'Pit'}${pit.duration ? ', ' + pit.duration + 'с' : ''})` : '';
              return ` ${ds.label} (${ds.fullName}): P${pos} · Отрыв: ${gap} · Круг: ${lTime}${pitNote}`;
            }
          }
        }
      },
      scales: {
        y: {
          reverse: true,
          min: 1,
          max: Math.max(20, model.series.length),
          ticks: { stepSize: 1, callback: v => `P${v}` },
          grid: { color: 'rgba(128,128,128,0.12)' }
        },
        x: {
          title: { display: true, text: 'Круг' },
          ticks: { maxTicksLimit: 15 },
          grid: { display: false }
        }
      }
    }
  });
  state.charts['positionsChart'] = chart;

  const applyHighlight = (idx) => {
    activeDriverIdx = idx;
    chart.data.datasets.forEach((ds, i) => {
      if (idx === null) {
        ds.borderWidth = 2.2;
        ds.borderColor = ds.baseColor;
        ds.backgroundColor = ds.baseColor;
      } else if (idx === i) {
        ds.borderWidth = 4;
        ds.borderColor = ds.baseColor;
        ds.backgroundColor = ds.baseColor;
      } else {
        ds.borderWidth = 1.5;
        ds.borderColor = ds.dimColor;
        ds.backgroundColor = ds.dimColor;
      }
    });
    box.querySelectorAll('#positionsLegend .pos-chip').forEach((c, i) => {
      c.classList.toggle('active', idx === i);
      c.classList.toggle('dimmed', idx !== null && idx !== i);
      c.setAttribute('aria-pressed', idx === i ? 'true' : 'false');
    });
    chart.update('none');
  };

  box.querySelectorAll('#positionsLegend .pos-chip').forEach(chip => {
    const idx = Number(chip.dataset.idx);
    chip.addEventListener('mouseenter', () => {
      if (pinnedDriverIdx === null) applyHighlight(idx);
    });
    chip.addEventListener('mouseleave', () => {
      if (pinnedDriverIdx === null) applyHighlight(null);
    });
    chip.addEventListener('click', () => {
      pinnedDriverIdx = pinnedDriverIdx === idx ? null : idx;
      applyHighlight(pinnedDriverIdx);
    });
  });
}

async function loadFastestLapTelemetry(season, race, results) {
  const fl = findOfficialFastestLap(results || []);
  const lapNumber = Number(fl?.FastestLap?.lap);
  const carNumber = Number(fl?.number);
  if (!fl || !lapNumber || !carNumber) return null;
  const session = await findOpenF1Session(season, race);
  if (!session) return null;
  const key = session.session_key;
  const laps = await openF1Get(`laps?session_key=${key}&driver_number=${carNumber}&lap_number=${lapNumber}`);
  const lap = laps[0];
  if (!lap?.date_start || !lap.lap_duration) return null;
  const start = new Date(lap.date_start);
  const end = new Date(start.getTime() + lap.lap_duration * 1000);
  const range = `date>=${start.toISOString()}&date<=${end.toISOString()}`;
  const car = await openF1Get(`car_data?session_key=${key}&driver_number=${carNumber}&${range}`, c => ({ date: c.date, speed: c.speed, n_gear: c.n_gear, throttle: c.throttle, brake: c.brake }));
  const loc = car.length >= 20 ? await openF1Get(`location?session_key=${key}&driver_number=${carNumber}&${range}`, l => ({ date: l.date, x: l.x, y: l.y })) : [];
  if (car.length < 20) return null;

  let dist = 0;
  const samples = car.map((c, i) => {
    if (i > 0) dist += (Number(car[i - 1].speed) / 3.6) * ((Date.parse(c.date) - Date.parse(car[i - 1].date)) / 1000);
    return { t: Date.parse(c.date), dist, speed: Number(c.speed), gear: Number(c.n_gear), throttle: Number(c.throttle), brake: Number(c.brake) > 0 };
  });
  const points = loc.filter(p => p.x || p.y).map(p => {
    const t = Date.parse(p.date);
    let nearest = samples[0];
    for (const s of samples) { if (Math.abs(s.t - t) < Math.abs(nearest.t - t)) nearest = s; else if (s.t > t) break; }
    return { x: p.x, y: p.y, speed: nearest.speed };
  });
  return {
    driver: fl.Driver,
    team: fl.Constructor?.name,
    lapNumber,
    lapTime: fl.FastestLap?.Time?.time,
    samples,
    points,
    stats: {
      top: Math.max(...samples.map(s => s.speed)),
      min: Math.min(...samples.map(s => s.speed)),
      fullThrottle: Math.round(samples.filter(s => s.throttle >= 98).length / samples.length * 100),
      braking: Math.round(samples.filter(s => s.brake).length / samples.length * 100),
      lengthKm: dist / 1000
    }
  };
}

function speedColour(speed, min, max) {
  const k = Math.max(0, Math.min(1, (speed - min) / Math.max(1, max - min)));
  return `hsl(${Math.round(220 - k * 220)}, 90%, 55%)`;
}

function drawSpeedMap(canvas, points, min, max) {
  if (!canvas || points.length < 2) return;
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 320;
  const h = canvas.clientHeight || 260;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const xs = points.map(p => p.x);
  const ys = points.map(p => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min((w - 24) / Math.max(1, maxX - minX), (h - 24) / Math.max(1, maxY - minY));
  const ox = (w - (maxX - minX) * scale) / 2;
  const oy = (h - (maxY - minY) * scale) / 2;
  const px = p => [ox + (p.x - minX) * scale, h - (oy + (p.y - minY) * scale)];
  ctx.lineCap = 'round';
  ctx.lineWidth = 5;
  for (let i = 1; i < points.length; i++) {
    const [x1, y1] = px(points[i - 1]);
    const [x2, y2] = px(points[i]);
    ctx.strokeStyle = speedColour(points[i].speed, min, max);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  const [sx, sy] = px(points[0]);
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(sx, sy, 5, 0, Math.PI * 2);
  ctx.fill();
}

function renderTelemetry(containerId, tel, title = 'Лучший круг гонки') {
  const box = document.getElementById(containerId);
  if (!box) return;
  if (ChartLib.waiting()) return void ChartLib.then(() => {
    if (box.isConnected) renderTelemetry(containerId, tel, title);
  });
  destroyChartsIn(box);
  if (!tel) {
    box.innerHTML = '<div class="empty">Телеметрия публикуется OpenF1 начиная с сезона 2023.</div>';
    return;
  }
  const { stats } = tel;
  box.innerHTML = `
    <div class="section-header-compact">
      <h3 class="h4"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/></svg> ${esc(title)}: ${esc(driverName(tel.driver))} · круг ${tel.lapNumber} · ${esc(tel.lapTime || '')}</h3>
      <span class="subtle" style="font-size:12px">Реальная телеметрия · OpenF1 car_data + location</span>
    </div>
    <div class="stat-grid" style="margin-bottom:14px">
      <div class="stat"><b>${stats.top}</b><span>макс. скорость, км/ч</span></div>
      <div class="stat"><b>${stats.min}</b><span>мин. скорость, км/ч</span></div>
      <div class="stat"><b>${stats.fullThrottle}%</b><span>круга в полный газ</span></div>
      <div class="stat"><b>${stats.braking}%</b><span>круга на тормозе</span></div>
    </div>
    <div class="telemetry-layout">
      <div class="speed-map-wrap">
        <canvas class="speed-map" id="${containerId}Map" aria-label="Карта трассы, раскрашенная по скорости"></canvas>
        <div class="speed-scale"><span>${stats.min} км/ч</span><i></i><span>${stats.top} км/ч</span></div>
      </div>
      <div class="chart-box"><canvas id="${containerId}Speed" role="img" aria-label="Скорость по дистанции круга"></canvas></div>
    </div>`;
  drawSpeedMap(document.getElementById(`${containerId}Map`), tel.points, stats.min, stats.top);
  const labels = tel.samples.map(s => (s.dist / 1000).toFixed(2));
  if (!window.Chart) return;
  new Chart(document.getElementById(`${containerId}Speed`), {
    type: 'line',
    data: {
      labels,
      datasets: [
        { label: 'Скорость, км/ч', data: tel.samples.map(s => s.speed), borderColor: '#e10600', borderWidth: 2, pointRadius: 0, yAxisID: 'y', tension: 0.2 },
        { label: 'Газ, %', data: tel.samples.map(s => s.throttle), borderColor: 'rgba(39,194,129,0.7)', backgroundColor: 'rgba(39,194,129,0.16)', fill: true, borderWidth: 1, pointRadius: 0, yAxisID: 'y2', stepped: true }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      // Reveal map and chart together. Never interpolate telemetry samples.
      animation: false,
      interaction: { mode: 'index', intersect: false },
      plugins: { tooltip: { callbacks: {
        title: items => `${items[0].label} км`,
        afterBody: items => `Передача: ${tel.samples[items[0].dataIndex]?.gear ?? '—'}${tel.samples[items[0].dataIndex]?.brake ? ' · тормоз' : ''}`
      } } },
      scales: {
        x: { ticks: { maxTicksLimit: 8 }, title: { display: true, text: 'Дистанция, км' }, grid: { display: false } },
        y: { title: { display: true, text: 'км/ч' }, grid: { color: 'rgba(128,128,128,0.12)' } },
        y2: { display: false, min: 0, max: 400 }
      }
    }
  });
}

async function renderSprintResults(season, round, containerId) {
  const box = document.getElementById(containerId);
  if (!box) return;
  try {
    const res = await request(`${season}/${round}/sprint.json`);
    const sprint = readRaces(res.data)[0]?.SprintResults || [];
    if (!box.isConnected) return;
    if (!sprint.length) {
      box.innerHTML = '<div class="empty">Результаты спринта ещё не опубликованы.</div>';
      return;
    }
    box.innerHTML = `
      <div class="table-wrap"><table>
        <thead><tr><th>#</th><th>Пилот</th><th>Команда</th><th class="num">Старт</th><th class="num">Очки</th><th>Статус</th></tr></thead>
        <tbody>${sprint.map(x => `
          <tr data-driver="${esc(x.Driver?.driverId)}" data-season="${esc(season)}" tabindex="0">
            <td style="width:40px"><span class="pos-badge ${x.position === '1' ? 'p1' : ''}">${esc(x.position)}</span></td>
            <td><b>${esc(driverName(x.Driver))}</b></td>
            <td>${esc(x.Constructor?.name || '—')}</td>
            <td class="num">${esc(x.grid || '—')}</td>
            <td class="num"><b>${esc(x.points || '0')}</b></td>
            <td>${esc(x.Time?.time || x.status || '')}</td>
          </tr>`).join('')}
        </tbody></table></div>`;
  } catch {
    if (box.isConnected) box.innerHTML = '<div class="empty">Не удалось загрузить результаты спринта.</div>';
  }
}

function initModalTabs(root, onOpen = {}) {
  const opened = new Set();
  const open = name => {
    root.querySelectorAll('.modal-tab').forEach(b => {
      const on = b.dataset.pane === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    root.querySelectorAll('.modal-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === name));
    if (!opened.has(name) && onOpen[name]) {
      opened.add(name);
      onOpen[name]();
    }
  };
  root.querySelectorAll('.modal-tab').forEach(b => b.addEventListener('click', () => open(b.dataset.pane)));
  const first = root.querySelector('.modal-tab.active') || root.querySelector('.modal-tab');
  if (first) open(first.dataset.pane);
  return open;
}

function driverSeasonMetrics(rounds) {
  const rows = [...rounds.values()].sort((a, b) => a.round - b.round);
  const races = rows.filter(x => x.race).map(x => x.race);
  const quals = rows.filter(x => x.qual).map(x => x.qual);
  const finishes = races.filter(r => !isActualDnf(r.status)).map(r => Number(r.position)).filter(Number.isFinite);
  const grids = races.map(r => Number(r.grid)).filter(g => g > 0);
  const avg = list => list.length ? list.reduce((a, b) => a + b, 0) / list.length : null;
  return {
    starts: races.length,
    points: races.reduce((s, r) => s + (Number(r.points) || 0), 0),
    wins: races.filter(r => r.position === '1').length,
    podiums: races.filter(r => Number(r.position) <= 3).length,
    top10: races.filter(r => Number(r.position) <= 10).length,
    poles: quals.filter(q => q.position === '1').length,
    fastest: races.filter(isOfficialFastestLap).length,
    dnfs: races.filter(r => isActualDnf(r.status)).length,
    avgFinish: avg(finishes),
    avgGrid: avg(grids)
  };
}

function afterModalClosed() {
  return new Promise(resolve => {
    if (!window._modalBackPending) return resolve();
    const done = () => { clearTimeout(timer); resolve(); };
    const timer = setTimeout(done, 500);
    window.addEventListener('popstate', () => setTimeout(done, 0), { once: true });
  });
}

async function compareWith(a, season, b = null) {
  state.comparePreset = { season: Number(season), a, b };
  setPageSeason('compare', Number(season));
  const sel = $('#compareSeason');
  if (sel) sel.value = String(season);
  closeModal();
  await afterModalClosed();
  if (state.tab === 'compare') loadComparePage(); else switchTab('compare');
}

async function loadComparePage({ signal = null } = {}) {
  const season = Number($('#compareSeason')?.value) || CURRENT_SEASON;
  setPageSeason('compare', season);
  const preset = state.comparePreset?.season === season ? state.comparePreset : null;
  try {
    const b = await loadSeasonBundle(season, { signal });
    if (signal?.aborted || Number($('#compareSeason').value) !== season) return;
    state.pageData.compare = { season, b };
    const opts = b.drivers.map(d => `<option value="${esc(d.Driver.driverId)}">${esc(driverName(d.Driver))} · ${esc(d.Constructors?.[0]?.name || '—')}</option>`).join('');
    const has = id => Boolean(id) && b.drivers.some(d => d.Driver.driverId === id);
    if (preset) {
      state.comparePreset = null;
      // нет напарника — второй пилот первый по зачёту, кроме самого пилота
      if (!has(preset.b) || preset.b === preset.a) preset.b = b.drivers.find(d => d.Driver.driverId !== preset.a)?.Driver.driverId || '';
    }
    ['compareA', 'compareB'].forEach((id, i) => {
      const el = $('#' + id);
      const prev = el.value;
      el.innerHTML = opts;
      const want = preset ? preset[i ? 'b' : 'a'] : prev;
      el.value = has(want) ? want : (b.drivers[i]?.Driver.driverId || '');
    });
    await renderComparison();
  } catch {
    if (!signal?.aborted) $('#compareResult').innerHTML = '<div class="error-box">Не удалось загрузить пилотов сезона. Проверьте сеть.</div>';
  }
}

async function renderComparison() {
  if (ChartLib.waiting()) return void ChartLib.then(() => renderComparison());
  const ctx = state.pageData.compare;
  const out = $('#compareResult');
  if (!ctx || !out) return;
  const a = $('#compareA').value;
  const b = $('#compareB').value;
  if (!a || !b || a === b) {
    destroyChartsIn(out);
    delete out.dataset.comparePair;
    state._compareGen = (state._compareGen || 0) + 1;
    out.innerHTML = '<div class="empty">Выберите двух разных пилотов.</div>';
    return;
  }
  const gen = state._compareGen = (state._compareGen || 0) + 1;
  const samePair = out.dataset.comparePair === [ctx.season, a, b].join('/');
  if (!samePair) {
    destroyChartsIn(out);
    delete out.dataset.comparePair;
    out.innerHTML = '<div class="loading">Сравниваем этап за этапом…</div>';
  }
  const rounds = new Map();
  const active = () => gen === state._compareGen && state.tab === 'compare' && ctx === state.pageData.compare &&
    a === $('#compareA').value && b === $('#compareB').value;
  let ready = false;
  const paint = () => {
    const ra = rounds.get(a), rb = rounds.get(b);
    if (samePair && !ra?.size && !rb?.size) return;
    if (ready && active()) FeatureScreens.mountBattle(out, ctx, a, b, ra, rb, active);
  };
  const load = async id => {
    const initial = await loadDriverSeasonRounds(ctx.season, id, _currentTabAbortController?.signal, {
      onFresh: latest => { rounds.set(id, latest); paint(); }
    });
    if (!rounds.has(id)) rounds.set(id, initial);
  };
  await Promise.all([load(a), load(b)]);
  ready = true;
  paint();
}

function renderChampionsArchive() {
  const box = $('#championsArchive');
  if (!box) return;
  const data = getEmbeddedSnapshot()?.endpoints?.['champions.json'];
  if (!data?.drivers?.length) {
    box.innerHTML = '<div class="empty">Архив чемпионов не встроен. Запустите scripts/embed_champions.py.</div>';
    return;
  }
  const tally = (list, nameOf) => Object.entries(list.reduce((acc, x) => {
    const n = nameOf(x);
    acc[n] = (acc[n] || 0) + 1;
    return acc;
  }, {})).sort((a, b) => b[1] - a[1]);
  const topDrivers = tally(data.drivers, x => driverName(x.driver)).slice(0, 6);
  const topTeams = tally(data.constructors, x => x.constructor.name).slice(0, 6);
  // newest decade first; the name with the most titles in a decade is shown only when it has more than one
  const byDec = {};
  data.drivers.forEach(x => { const d = Math.floor(Number(x.season) / 10) * 10; (byDec[d] = byDec[d] || []).push(x); });
  const decades = Object.keys(byDec).map(Number).sort((a, b) => b - a).map(from => {
    const list = byDec[from].slice().sort((a, b) => Number(b.season) - Number(a.season));
    const best = tally(list, x => x.driver.familyName)[0];
    return { from, list, lead: best && best[1] > 1 ? best : null };
  });
  box.innerHTML = `
    <div class="champ-leaders">
      <div><h3 class="h4">Больше всего титулов · пилоты</h3>${topDrivers.map(([n, c]) => `<div class="champ-leader"><span>${esc(n)}</span><b>${c}</b></div>`).join('')}</div>
      <div><h3 class="h4">Больше всего титулов · конструкторы</h3>${topTeams.map(([n, c]) => `<div class="champ-leader"><span>${esc(n)}</span><b>${c}</b></div>`).join('')}</div>
    </div>
    <div class="champ-wall">${decades.map(dec => `
      <section class="champ-decade" aria-label="${dec.from}-е">
        <h3 class="champ-dec-h">${dec.from}-е<small>${dec.list.length} ${ruPlural(dec.list.length, ['титул', 'титула', 'титулов'])}${dec.lead ? `<br>больше всех: ${esc(dec.lead[0])} ×${dec.lead[1]}` : ''}</small></h3>
        <div class="champ-grid">${dec.list.map(x => `
          <button class="champ-chip${dec.lead && x.driver.familyName === dec.lead[0] ? ' top' : ''}" data-history-season="${x.season}" title="${esc(driverName(x.driver))} · ${esc(x.constructor || '')} · ${esc(x.points)} очк.">
            <b>${x.season}</b><span>${esc(x.driver.familyName)}</span>
          </button>`).join('')}
        </div>
      </section>`).join('')}
    </div>`;
  ChampThumb.bind(box, data.drivers);
  box.querySelectorAll('[data-history-season]').forEach(btn => btn.addEventListener('click', () => {
    $('#historySeason').value = btn.dataset.historySeason;
    loadHistory();
    $('#historyTable')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

function buildSeasonIcs(races) {
  const sessions = [
    ['FirstPractice', '1-я тренировка', 60],
    ['SecondPractice', '2-я тренировка', 60],
    ['ThirdPractice', '3-я тренировка', 60],
    ['SprintQualifying', 'Спринт-квалификация', 45],
    ['SprintShootout', 'Спринт-квалификация', 45],
    ['Sprint', 'Спринт', 60],
    ['Qualifying', 'Квалификация', 60]
  ];
  const stamp = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const escIcs = v => String(v || '').replace(/[\\,;]/g, m => '\\' + m).replace(/\n/g, '\\n');
  const events = [];
  const add = (race, key, title, start, minutes) => {
    if (!Number.isFinite(start.getTime())) return;
    const end = new Date(start.getTime() + minutes * 60000);
    events.push([
      'BEGIN:VEVENT',
      `UID:f1-${race.season}-${race.round}-${key}@f1-timeline`,
      `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:${escIcs(`F1 · ${race.raceName} · ${title}`)}`,
      `LOCATION:${escIcs(`${race.Circuit?.circuitName || ''}, ${race.Circuit?.Location?.locality || ''}, ${race.Circuit?.Location?.country || ''}`)}`,
      'END:VEVENT'
    ].join('\r\n'));
  };
  races.forEach(race => {
    sessions.forEach(([key, title, minutes]) => {
      const s = race[key];
      if (s?.date && s?.time) add(race, key, title, new Date(`${s.date}T${s.time}`), minutes);
    });
    if (race.date && race.time) add(race, 'Race', 'Гонка', new Date(`${race.date}T${race.time}`), 120);
  });
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//F1 Timeline//RU', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Формула-1', ...events, 'END:VCALENDAR'].join('\r\n');
}

async function exportCalendarIcs() {
  const season = Number($('#calendarSeason')?.value) || CURRENT_SEASON;
  try {
    const res = await request(`${season}.json`);
    const races = readRaces(res.data);
    if (!races.length) throw new Error('empty');
    const blob = new Blob([buildSeasonIcs(races)], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `f1-${season}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(`Календарь ${season} сохранён: откройте файл, чтобы добавить сессии`);
  } catch {
    toast('Не удалось собрать календарь сезона');
  }
}

function driverPhotoFallback(img) {
  const hero = img.closest('.dp-hero');
  if (!hero) return;
  const avatar = document.createElement('div');
  avatar.className = 'avatar dp-avatar';
  avatar.textContent = img.dataset.initials;
  hero.classList.remove('has-photo');
  img.replaceWith(avatar);
}

function upgradeHeroPhoto(driver) {
  const hero = $('#modalBody .dp-hero');
  Headshots.load().then(() => {
    const url = Headshots.url(driver.code, 4);
    if (!hero?.isConnected || !url || hero.querySelector('.dp-photo') || !$('#modal')?.classList.contains('open')) return;
    const img = document.createElement('img');
    img.className = 'dp-photo';
    img.alt = driverName(driver);
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => { img.remove(); hero.classList.remove('has-photo'); };
    img.onload = () => { hero.classList.add('has-photo'); hero.querySelector('.dp-avatar')?.remove(); };
    img.src = url;
    hero.insertBefore(img, hero.querySelector('.dp-id'));
  });
}

function ageFrom(dob) {
  const t = Date.parse(dob);
  if (!Number.isFinite(t)) return null;
  const diff = Date.now() - t;
  return Math.floor(diff / (365.2425 * 24 * 3600 * 1000));
}

function computeDriverTraits(season) {
  const key = Number(season);
  if (_traitCache.has(key)) return _traitCache.get(key);
  const eps = getEmbeddedSnapshot()?.endpoints || {};
  const per = {};
  const get = id => (per[id] = per[id] || { starts: 0, wins: 0, podiums: 0, poles: 0, fastest: 0, dnf: 0, pts: 0, gain: 0, gainN: 0 });
  let rounds = 0, qualRounds = 0;
  Object.keys(eps).forEach(k => {
    const m = k.match(/^(\d{4})\/(\d+)\/(results|qualifying)\.json$/);
    if (!m || Number(m[1]) !== key) return;
    const race = readRaces(eps[k])[0];
    if (m[3] === 'results') {
      if (!race?.Results?.length) return;
      rounds++;
      race.Results.forEach(r => {
        const s = get(r.Driver.driverId);
        s.starts++;
        const pos = Number(r.position);
        if (pos === 1) s.wins++;
        if (pos <= 3) s.podiums++;
        if (pos <= 10) s.pts++;
        if (isOfficialFastestLap(r)) s.fastest++;
        if (isActualDnf(r.status)) s.dnf++;
        else if (Number(r.grid) > 0) { s.gain += Number(r.grid) - pos; s.gainN++; }
      });
    } else {
      if (race?.QualifyingResults?.length) qualRounds++;
      (race?.QualifyingResults || []).forEach(q => { if (q.position === '1') get(q.Driver.driverId).poles++; });
    }
  });
  if (rounds < 3) { _traitCache.set(key, null); return null; }
  _traitStats.set(key, { per, rounds, qualRounds });
  const eligible = Object.entries(per).filter(([, s]) => s.starts >= Math.max(3, rounds * 0.5));
  const defs = [
    { id: 'poles', icon: '⏱', label: 'Король квалификаций', value: s => s.poles, min: 1, text: v => `${v} ${ruPlural(v, ['поул', 'поула', 'поулов'])} в сезоне` },
    { id: 'wins', icon: '🏆', label: 'Охотник за победами', value: s => s.wins, min: 1, text: v => `${v} ${ruPlural(v, ['победа', 'победы', 'побед'])} в сезоне` },
    { id: 'fastest', icon: '⚡', label: 'Король быстрых кругов', value: s => s.fastest, min: 1, text: v => `${v} ${ruPlural(v, ['лучший круг', 'лучших круга', 'лучших кругов'])}` },
    { id: 'gain', icon: '↗', label: 'Мастер атаки', value: s => (s.gainN ? s.gain / s.gainN : -99), min: 0.01, text: v => `в среднем ${v > 0 ? '+' : ''}${v.toFixed(1)} позиции за гонку`, fmt: v => v },
    { id: 'points', icon: '🎯', label: 'Всегда в очках', value: s => s.pts / s.starts, min: 0.01, text: (v, s) => `${s.pts} ${ruPlural(s.pts, ['финиш', 'финиша', 'финишей'])} в очках из ${s.starts}` },
    { id: 'reliab', icon: '🛡', label: 'Железная надёжность', value: s => -s.dnf / s.starts, min: -1, text: (v, s) => s.dnf ? `${s.dnf} ${ruPlural(s.dnf, ['сход', 'схода', 'сходов'])} за ${s.starts} ${ruPlural(s.starts, ['гонку', 'гонки', 'гонок'])}` : `без сходов за ${s.starts} ${ruPlural(s.starts, ['гонку', 'гонки', 'гонок'])}` }
  ];
  const usable = defs.filter(d => d.id !== 'poles' || qualRounds >= rounds);
  const ranks = {};
  usable.forEach(def => {
    const sorted = eligible.map(([id, s]) => [id, def.value(s)]).sort((a, b) => b[1] - a[1]);
    sorted.forEach(([id, v], i) => { (ranks[id] = ranks[id] || []).push({ def, rank: i + 1, v }); });
  });
  const out = {};
  eligible.forEach(([id, s]) => {
    const cands = (ranks[id] || []).filter(c => c.v >= c.def.min).sort((a, b) => a.rank - b.rank || defs.indexOf(a.def) - defs.indexOf(b.def));
    const best = cands[0];
    out[id] = best
      ? { icon: best.def.icon, label: best.rank === 1 ? best.def.label : `${best.rank}-й: ${best.def.label.toLowerCase()}`, text: best.def.text(best.v, s), rank: best.rank, rounds }
      : { icon: '🏁', label: 'Боец пелотона', text: `${s.starts} ${ruPlural(s.starts, ['гонка', 'гонки', 'гонок'])} в сезоне`, rank: 99, rounds };
    // для квадратиков в шапке личного дела: до трёх показателей, где у пилота лучшее место, только первая десятка
    out[id].list = cands.filter(c => c.rank <= 10).slice(0, 3)
      .map(c => ({ id: c.def.id, rank: c.rank, name: c.def.label.toLowerCase(), text: c.def.text(c.v, s) }));
  });
  _traitCache.set(key, out);
  return out;
}

function loadDriverCareer(driverId) {
  if (_careerCache.has(driverId)) return _careerCache.get(driverId);
  const task = (async () => {
    const total = async path => Number((await request(path)).data.MRData.total);
    const seasonsRes = await request(`drivers/${driverId}/seasons.json?limit=100`);
    const years = (seasonsRes.data.MRData.SeasonTable?.Seasons || []).map(s => Number(s.season)).sort((a, b) => a - b);
    if (!years.length) throw new Error('no seasons');
    const standingFor = async y => {
      const fromSnap = !isLiveSeasonPath(String(y)) && readDrivers(readSnapshot(`${y}/driverstandings.json`)?.data).find(d => d.Driver.driverId === driverId);
      const row = fromSnap || readDrivers((await request(`${y}/drivers/${driverId}/driverstandings.json`)).data)[0];
      return { season: y, pos: row ? Number(row.position) || null : null, pts: row ? Number(row.points) : null, wins: row ? Number(row.wins) : null, team: row?.Constructors?.map(c => c.name).join(' / ') || '—' };
    };
    const [rows, starts, w1, w2, w3, poles, fastest] = await Promise.all([
      mapLimit(years, 3, standingFor),
      total(`drivers/${driverId}/results.json?limit=1`).catch(() => null),
      request(`drivers/${driverId}/results/1.json?limit=100`).catch(() => null),
      total(`drivers/${driverId}/results/2.json?limit=1`).catch(() => null),
      total(`drivers/${driverId}/results/3.json?limit=1`).catch(() => null),
      total(`drivers/${driverId}/qualifying/1.json?limit=1`).catch(() => null),
      total(`drivers/${driverId}/fastest/1/results.json?limit=1`).catch(() => null)
    ]);
    let winRaces = w1 ? readRaces(w1.data) : [];
    const wins = w1 ? Number(w1.data.MRData.total) : null;
    if (wins && wins > winRaces.length) {
      const more = await request(`drivers/${driverId}/results/1.json?limit=100&offset=100`).catch(() => null);
      if (more) winRaces = winRaces.concat(readRaces(more.data));
    }
    const circuits = {};
    winRaces.forEach(r => {
      const n = r.Circuit?.circuitName || '—';
      circuits[n] = (circuits[n] || 0) + 1;
    });
    const seasons = rows.filter(Boolean);
    return {
      seasons,
      debut: years[0],
      titles: seasons.filter(s => s.pos === 1).map(s => s.season),
      totals: { starts, wins, podiums: wins !== null && w2 !== null && w3 !== null ? wins + w2 + w3 : null, poles, fastest, points: seasons.reduce((a, s) => a + (s.pts || 0), 0) },
      circuits: Object.entries(circuits).sort((a, b) => b[1] - a[1]).slice(0, 6)
    };
  })();
  task.catch(() => _careerCache.delete(driverId));
  _careerCache.set(driverId, task);
  return task;
}

function renderCareerPane(box, career, pal) {
  if (!box?.isConnected) return;
  const t = career.totals;
  const n = v => (v === null || v === undefined ? '—' : fmtNum(v));
  const maxWins = career.circuits[0]?.[1] || 1;
  box.innerHTML = `
    <div class="dp-titles ${career.titles.length ? 'has' : ''}">
      ${career.titles.length
        ? `<span class="dp-trophy">${uiIcon('trophy')}</span><div><b>${career.titles.length}× чемпион мира</b><small>${career.titles.join(' · ')}</small></div>`
        : `<div><b>Дебют в Формуле‑1: ${career.debut}</b><small>${career.seasons.length} ${ruPlural(career.seasons.length, ['сезон', 'сезона', 'сезонов'])} в чемпионате</small></div>`}
    </div>
    <div class="stat-grid dp-totals">
      <div class="stat"><b>${n(t.starts)}</b><span>гонок</span></div>
      <div class="stat"><b>${n(t.wins)}</b><span>побед</span></div>
      <div class="stat"><b>${n(t.podiums)}</b><span>подиумов</span></div>
      <div class="stat"><b>${n(t.poles)}</b><span>поулов</span></div>
      <div class="stat"><b>${n(t.fastest)}</b><span>лучших кругов</span></div>
      <div class="stat"><b>${n(Math.round(t.points * 10) / 10)}</b><span>очков за карьеру*</span></div>
    </div>
    <h3 class="dp-h">Сезон за сезоном</h3>
    <div class="table-wrap"><table class="career-table">
      <thead><tr><th>Сезон</th><th>Команда</th><th class="num">Место</th><th class="num">Очки</th><th class="num col-wins">Победы</th></tr></thead>
      <tbody>${career.seasons.slice().reverse().map(s => {
        const color = teamColor(String(s.team).split(' / ')[0]);
        return `<tr class="${s.pos === 1 ? 'champ-row' : ''}">
          <td><b>${s.season}</b></td>
          <td><div class="team-cell"><span class="team-livery-bar" style="background:${color}"></span>${esc(s.team)}</div></td>
          <td class="num">${s.pos === 1 ? uiIcon('trophy') + ' ' : ''}${s.pos ? 'P' + s.pos : '—'}</td>
          <td class="num"><b>${s.pts !== null ? fmtNum(s.pts) : '—'}</b></td>
          <td class="num col-wins">${s.wins !== null ? fmtNum(s.wins) : '—'}</td>
        </tr>`;
      }).join('')}</tbody></table></div>
    ${career.circuits.length ? `<h3 class="dp-h">Где побеждал чаще всего</h3>
      <div class="dp-bars">${career.circuits.map(([name, c]) => `<div class="dp-bar"><span>${esc(name)}</span><div><i style="width:${(c / maxWins * 100).toFixed(0)}%"></i></div><b>${c}</b></div>`).join('')}</div>` : ''}
    <p class="subtle" style="font-size:12px;margin:14px 0 0">* Очки считаются по регламенту своей эпохи, поэтому напрямую сравнивать разные десятилетия нельзя. Источник: Jolpica F1.</p>`;
}

function traitIcon(id) {
  return `<svg class="tt-ic" viewBox="0 0 24 24" aria-hidden="true">${TRAIT_ICONS[id] || TRAIT_ICONS.points}</svg>`;
}

function driverHeroHtml({ d, teamName, pal, season, trait, favId, photo = null, carBg = null, mate = null, compare = false }) {
  const flag = flagOf(d.nationality);
  const age = ageFrom(d.dateOfBirth);
  const num = d.permanentNumber || '';
  const initials = `${(d.givenName || '?')[0]}${(d.familyName || '?')[0]}`;
  const titles = ChampionHall.allTitles(d.driverId);
  const reigning = ChampionHall.current();
  const isReigning = reigning && reigning.row.Driver.driverId === d.driverId;
  // фото болида команды (Wikimedia Commons) фоном шапки; у действующего чемпиона фон — фото зала, болид не нужен
  const bg = isReigning ? null : carBg;
  return `<div class="dp-hero${photo ? ' has-photo' : ''}${isReigning ? ' is-champion' : ''}${bg ? ' has-carbg' : ''}">
    ${isReigning ? '<div class="hall-bg dp-hall" aria-hidden="true"></div>' : ''}
    ${bg ? `<div class="dp-carbg" aria-hidden="true"><img class="${LoadedImgs.has(bg.small) ? 'loaded' : ''}" src="${esc(bg.small)}" srcset="${esc(bg.small)} 640w, ${esc(bg.src)} 1280w" sizes="(max-width: 720px) 100vw, 920px" alt="" decoding="async"><b></b><i></i></div>` : ''}
    <span class="hud-corner tl" aria-hidden="true"></span><span class="hud-corner tr" aria-hidden="true"></span><span class="hud-corner bl" aria-hidden="true"></span><span class="hud-corner br" aria-hidden="true"></span>
    <span class="dp-stripe"></span>
    ${num ? `<div class="dp-bignum" aria-hidden="true">${esc(num)}</div>` : ''}
    ${photo ? `<img class="dp-photo" src="${esc(photo)}" alt="${esc(driverName(d))}" width="432" height="540" fetchpriority="high" referrerpolicy="no-referrer" data-initials="${esc(initials)}" onerror="driverPhotoFallback(this)">` : ''}
    ${photo ? '' : `<div class="avatar dp-avatar" data-wiki="${esc(d.url || '')}">${esc(initials)}</div>`}
    <div class="dp-id">
      <div class="dp-name">
        <div class="dp-team"><i></i>${esc(teamName)} · сезон ${season}</div>
        <h2><span>${esc(d.givenName || '')}</span>${esc(d.familyName || '')}</h2>
        <div class="dp-meta">${flag ? `<span class="dp-flag">${flag}</span>` : ''}${esc(ruNat(d.nationality) || '')}${age !== null ? ` · ${age} ${ruPlural(age, ['год', 'года', 'лет'])} (${esc(d.dateOfBirth)})` : ''}<span id="dpDebut"></span></div>
        ${compare ? `<button type="button" class="dp-compare" data-compare-mate="${esc(mate?.driverId || '')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h11l-3-3M17 17H6l3 3"/></svg>${mate ? `Сравнить с ${esc(mate.familyName || driverName(mate))}` : 'Сравнить с пилотом'}</button>` : ''}
        ${titles.length ? `<div class="dp-titles" title="Титулы чемпиона мира: архив чемпионов Jolpica${isReigning && !reigning.final ? '; последний решён математически' : ''}"><b>${titles.length > 1 ? `${titles.length}× ч` : 'Ч'}емпион мира</b><small>${titles.map(esc).join(' · ')}</small></div>` : ''}
      </div>
    </div>
    ${Favs.button('driver', favId, true)}
    <div class="dp-signature">
      ${num ? `<div class="dp-plate" title="Гоночный номер"><small>№</small><b>${esc(num)}</b></div>` : ''}
      ${(trait?.list || []).map(t => `<div class="dp-trait" title="${esc(`${t.rank}-е место среди пилотов сезона по результатам ${trait.rounds} ${ruPlural(trait.rounds, ['этапа', 'этапов', 'этапов'])}`)}">${traitIcon(t.id)}<b>${t.rank}-й</b><span class="tt-name">${esc(t.name)}</span><small>${esc(t.text)}</small></div>`).join('')}
    </div>
    ${bg ? `<small class="dp-carbg-credit"><button type="button" class="info-tip info-tip-text" aria-label="Фото болида: автор и лицензия" aria-expanded="false">Фото: Wikimedia Commons <span aria-hidden="true">i</span></button><span class="info-tip-body" hidden><a href="${esc(bg.source)}" target="_blank" rel="noopener noreferrer">${esc(bg.author)} · ${esc(bg.licence)}</a></span></small>` : ''}
    <div class="dp-palette" title="Палитра команды ${esc(teamName)}"><i style="background:${pal.p}"></i><i style="background:${pal.s}"></i><i style="background:${pal.a}"></i></div>
  </div>`;
}

function seasonLogHtml(raceResults, qualResults) {
  if (!raceResults.length) return '<div class="empty">Результаты этапов сезона пока недоступны.</div>';
  const qualBy = {};
  qualResults.forEach(q => { qualBy[q.round] = q; });
  return `<div class="table-wrap"><table class="career-table">
    <thead><tr><th>Этап</th><th>Гран-при</th><th class="num">Квал.</th><th class="num">Старт</th><th class="num">Финиш</th><th class="num col-gap">Очки</th></tr></thead>
    <tbody>${raceResults.map(r => {
      const pos = Number(r.position);
      const dnf = isActualDnf(r.status);
      const grid = Number(r.grid) || 0;
      const delta = !dnf && grid ? grid - pos : null;
      return `<tr data-race="${esc(r.round)}" data-season="${esc(r.season || state.season)}" tabindex="0">
        <td>${esc(r.round)}</td>
        <td><b>${esc(ruGP(r.raceName, true))}</b></td>
        <td class="num">${qualBy[r.round] ? 'P' + esc(qualBy[r.round].position) : '—'}</td>
        <td class="num">${grid ? 'P' + grid : 'pit'}</td>
        <td class="num"><span class="pos-badge ${pos === 1 ? 'p1' : pos === 2 ? 'p2' : pos === 3 ? 'p3' : ''}">${dnf ? '✕' : pos}</span>${delta ? `<small class="delta ${delta > 0 ? 'up' : 'down'}">${delta > 0 ? '▲' : '▼'}${Math.abs(delta)}</small>` : ''}</td>
        <td class="num col-gap">${esc(r.points || 0)}</td>
      </tr>`;
    }).join('')}</tbody></table></div>`;
}

async function loadMyPage({ checklist = true, stats = true } = {}) {
  await Promise.all([checklist && loadMyChecklist(), stats && loadMyWatched()]);
}

async function loadMyChecklist() {
  const generation = state.myChecklistGeneration = (state.myChecklistGeneration || 0) + 1;
  const sel = $('#mySeason');
  if (sel && !sel.options.length) {
    sel.innerHTML = Array.from({ length: CURRENT_SEASON - 2017 }, (_, i) => CURRENT_SEASON - i).map(y => `<option value="${y}">${y}</option>`).join('');
  }
  const season = Number(sel?.value) || CURRENT_SEASON;
  const chk = $('#myChecklist');
  try {
    const races = readRaces((await request(`${season}.json`)).data).filter(r => isRaceCompleted({ ...r, season }));
    if (generation === state.myChecklistGeneration && chk?.isConnected) {
      const watched = Watch.read();
      chk.innerHTML = races.length ? races.map(r => {
        const id = `${season}-${r.round}`;
        const on = Boolean(watched[id]);
        return `<button type="button" class="check-chip${on ? ' on' : ''}" data-watch="${id}" aria-pressed="${on}" title="${esc(ruGP(r.raceName))}"><small>R${esc(r.round)}</small><span>${esc(ruGP(r.raceName, true))}</span></button>`;
      }).join('') : '<div class="empty">В этом сезоне ещё нет прошедших гонок.</div>';
    }
  } catch {
    if (generation === state.myChecklistGeneration && chk?.isConnected) chk.innerHTML = '<div class="empty">Не удалось загрузить календарь сезона.</div>';
  }
}

async function loadMyWatched() {
  const generation = state.myWatchedGeneration = (state.myWatchedGeneration || 0) + 1;
  const watched = Watch.read();
  const keys = Object.keys(watched);
  PageMotif.stat('my', keys.length, ruPlural(keys.length, ['гонка отмечена', 'гонки отмечены', 'гонок отмечено']));
  const statsBox = $('#myStats'), listBox = $('#myList');
  if (!keys.length) {
    statsBox.innerHTML = '';
    listBox.innerHTML = `<div class="my-empty"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4"/><path d="M5 5h11l-2 4 2 4H5"/></svg><b>Здесь появятся ваши гонки</b><p>Отметьте просмотренную гонку в списке выше или в её окне.</p></div>`;
    return;
  }
  statsBox.innerHTML = '<div class="loading" style="grid-column:1/-1">Считаем вашу статистику…</div>';
  const details = (await mapLimit(keys, 3, async k => {
    if (generation !== state.myWatchedGeneration) return null;
    const [y, r] = k.split('-').map(Number);
    const res = await request(`${y}/${r}/results.json`).catch(() => null);
    const race = readRaces(res?.data)[0];
    return race ? { key: k, season: y, round: r, race, winner: race.Results?.[0], at: watched[k] } : null;
  })).filter(Boolean);
  if (generation !== state.myWatchedGeneration || !statsBox.isConnected) return;

  const tally = (list, f) => Object.entries(list.reduce((a, x) => { const n = f(x); if (n) a[n] = (a[n] || 0) + 1; return a; }, {})).sort((a, b) => b[1] - a[1]);
  const circuit = tally(details, d => d.race.Circuit?.circuitName)[0];
  const winner = tally(details, d => d.winner && driverName(d.winner.Driver))[0];
  const team = tally(details, d => d.winner?.Constructor?.name)[0];
  const favIds = Favs.list('driver');
  const mine = favIds.length ? details.flatMap(d => (d.race.Results || []).filter(x => favIds.includes(x.Driver.driverId))) : [];
  const avg = mine.length ? mine.map(x => Number(x.position)).filter(Number.isFinite).reduce((a, b) => a + b, 0) / mine.length : null;
  const seasonsSeen = new Set(details.map(d => d.season)).size;
  const doneNow = (state.calendar || []).filter(r => isRaceCompleted({ ...r, season: state.season })).length;
  const watchedNow = details.filter(d => d.season === CURRENT_SEASON).length;
  const card = (big, label, sub = '') => `<div class="my-stat"><b>${big}</b><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}</div>`;
  statsBox.innerHTML = [
    card(details.length, ruPlural(details.length, ['гонка просмотрена', 'гонки просмотрены', 'гонок просмотрено']), `${seasonsSeen} ${ruPlural(seasonsSeen, ['сезон', 'сезона', 'сезонов'])}`),
    doneNow ? card(`${Math.round(watchedNow / doneNow * 100)}%`, `сезона ${CURRENT_SEASON} просмотрено`, `${watchedNow} из ${doneNow} ${ruPlural(doneNow, ['гонки', 'гонок', 'гонок'])}`) : '',
    circuit ? card(esc(String(circuit[0]).replace(/ (Circuit|Autodrome|Grand Prix Circuit)$/, '')), 'любимая трасса', `${circuit[1]} ${ruPlural(circuit[1], ['гонка', 'гонки', 'гонок'])}`) : '',
    winner ? card(esc(winner[0]), 'чаще всех побеждал у вас', `${winner[1]} ${ruPlural(winner[1], ['победа', 'победы', 'побед'])}`) : '',
    team ? card(esc(team[0]), 'самая успешная команда', `${team[1]} ${ruPlural(team[1], ['победа', 'победы', 'побед'])}`) : '',
    avg !== null ? card(`P${avg.toFixed(1)}`, favIds.length > 1 ? 'средний финиш ваших пилотов' : 'средний финиш вашего пилота', `${mine.length} ${ruPlural(mine.length, ['результат', 'результата', 'результатов'])} в просмотренных гонках`) : ''
  ].join('');
  listBox.innerHTML = `<div class="history-list" style="max-height:none">${details.sort((a, b) => Date.parse(b.race.date) - Date.parse(a.race.date)).map(d => `
    <div class="history-row" data-race="${d.round}" data-season="${d.season}" role="button" tabindex="0">
      <b class="history-year">${d.season}</b>
      <div class="history-main"><strong>${esc(d.race.raceName)}</strong>
        <div class="subtle" style="font-size:12px">${d.winner ? `${uiIcon('trophy')} ${esc(driverName(d.winner.Driver))} · ${esc(d.winner.Constructor?.name || '')}` : 'Результат не опубликован'}</div></div>
      <button class="check-chip on" data-watch="${d.key}" aria-label="Убрать отметку" title="Убрать отметку">✓</button>
    </div>`).join('')}</div>`;
}

async function loadOvertakeEvents(season, race, results, pitStops = []) {
  const session = await findOpenF1Session(season, race);
  if (!session) return [];
  const key = session.session_key;
  const driverSlim = d => ({ driver_number: d.driver_number, name_acronym: d.name_acronym, broadcast_name: d.broadcast_name, full_name: d.full_name, team_name: d.team_name, team_colour: d.team_colour });
  const lapSlim = l => ({ driver_number: l.driver_number, lap_number: l.lap_number, date_start: l.date_start, lap_duration: l.lap_duration, is_pit_out_lap: l.is_pit_out_lap });
  const ov = await openF1Get(`overtakes?session_key=${key}`);
  const drivers = await openF1Get(`drivers?session_key=${key}`, driverSlim);
  const laps = await openF1Get(`laps?session_key=${key}`, lapSlim);
  const byNum = {};
  drivers.forEach(d => { byNum[d.driver_number] = d; });
  const lapsBy = {};
  laps.forEach(l => { if (l.date_start) (lapsBy[l.driver_number] = lapsBy[l.driver_number] || []).push(l); });
  Object.values(lapsBy).forEach(list => list.sort((a, b) => Date.parse(a.date_start) - Date.parse(b.date_start)));
  const lapAt = (num, date) => {
    const t = Date.parse(date);
    let lap = null;
    (lapsBy[num] || []).forEach(l => { if (Date.parse(l.date_start) <= t) lap = l.lap_number; });
    return lap;
  };
  const idByNum = {};
  (results || []).forEach(r => { idByNum[Number(r.number)] = r.Driver?.driverId; });
  const pitLaps = {};
  (pitStops || []).forEach(ps => { (pitLaps[ps.driverId] = pitLaps[ps.driverId] || []).push(Number(ps.lap)); });
  const nearPit = (num, lap) => lap !== null && (pitLaps[idByNum[num]] || []).some(l => Math.abs(l - lap) <= 1);
  const real = ov.map(o => ({ o, lap: lapAt(o.overtaking_driver_number, o.date) }))
    .filter(({ o, lap }) => !nearPit(o.overtaking_driver_number, lap) && !nearPit(o.overtaken_driver_number, lap));
  return real.map(({ o, lap }) => {
    const a = byNum[o.overtaking_driver_number]?.name_acronym || `#${o.overtaking_driver_number}`;
    const b = byNum[o.overtaken_driver_number]?.name_acronym || `#${o.overtaken_driver_number}`;
    return {
      lap,
      type: 'OVERTAKE',
      badge: 't-badge-battle',
      title: `${a} обошёл ${b}`,
      desc: `${a} поднимается на P${o.position} · данные OpenF1 без смен позиций из-за пит-стопов`,
      turn: null, progress: null, locationStatus: 'UNAVAILABLE'
    };
  });
}
