// Widget del post sulla moka. Il modello è in moka-model.js; qui solo interfaccia e grafici.
(() => {
  'use strict';
  const first = document.querySelector('figure.mk');
  if (!first || !window.Chart || !window.MokaModel) return;
  const { simulate } = window.MokaModel;
  const en = first.lang === 'en';
  const tr = (it, english) => en ? english : it;
  const locale = tr('it-IT', 'en-US');
  const num = (x, digits = 1) => x.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const deg = x => num(x, 0) + '\u00a0°C';
  const pct = (x, d = 1) => num(x, d) + '%';
  const mmss = s => {
    const seconds = Math.round(s);
    return Math.floor(seconds / 60) + '′' + String(seconds % 60).padStart(2, '0') + '″';
  };
  const palette = {};
  const redraw = [];

  function theme() {
    const css = getComputedStyle(first);
    for (const key of ['ink', 'muted', 'grid', 'paper', 'water', 'coffee', 'easy', 'hard', 'band'])
      palette[key] = css.getPropertyValue('--mk-' + key).trim();
    redraw.forEach(update => update());
  }

  const range = (name, label, min, max, value, step) =>
    `<label class="mk-range"><span>${label}</span><span class="mk-value" aria-hidden="true"></span>
      <input type="range" name="${name}" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  const reset = `<button type="button" class="mk-reset">${tr('Ripristina', 'Reset')}</button>`;

  function panel(id, controls, formats) {
    const root = document.getElementById('mk-' + id);
    if (!root) return null;
    const find = s => root.querySelector(s);
    find('.mk-controls').innerHTML = controls;
    const read = () => {
      const v = {};
      for (const field of root.querySelectorAll('input[type="range"]')) {
        const x = field.valueAsNumber, text = formats[field.name](x);
        field.previousElementSibling.textContent = text;
        field.setAttribute('aria-valuetext', text);
        v[field.name] = x;
      }
      return v;
    };
    const results = entries => {
      find('.mk-results').innerHTML = entries.map(([label, value, note]) =>
        `<div><span>${label}</span><strong>${value}</strong>${note ? `<small>${note}</small>` : ''}</div>`).join('');
    };
    function mount(configure, type, plugins = []) {
      const canvas = find('canvas');
      find('.mk-body').hidden = false;
      let chart, pending = false;
      function update() {
        const { data, options } = configure(read());
        if (chart) { chart.data = data; chart.options = options; chart.update('none'); }
        else chart = new Chart(canvas, { type, data, options, plugins });
      }
      // un solo calcolo per fotogramma mentre si trascina il cursore
      find('.mk-controls').addEventListener('input', () => {
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => { pending = false; update(); });
      });
      const button = find('.mk-reset');
      if (button) button.onclick = () => {
        for (const field of root.querySelectorAll('input')) field.value = field.defaultValue;
        update();
      };
      update();
      redraw.push(update);
      find('.mk-fallback').hidden = true;
      return update;
    }
    return { find, results, mount };
  }

  function baseOptions(x, y, tooltip, legend = true) {
    const { ink, muted, grid, paper } = palette;
    return {
      animation: false, responsive: true, maintainAspectRatio: false, locale,
      interaction: { mode: 'nearest', intersect: false },
      scales: {
        x: { type: 'linear', border: { color: grid }, grid: { color: grid }, ...x,
          ticks: { color: muted, ...(x.ticks || {}) }, title: { display: true, color: muted, text: x.label } },
        y: { border: { display: false }, grid: { color: grid }, ...y,
          ticks: { color: muted, ...(y.ticks || {}) }, title: { display: true, color: muted, text: y.label } }
      },
      plugins: {
        legend: { display: legend, position: 'bottom', onClick: null,
          labels: { color: ink, boxWidth: 14, boxHeight: 8, padding: 14,
            filter: item => !item.text.startsWith('_') } },
        tooltip: { backgroundColor: ink, titleColor: paper, bodyColor: paper, displayColors: false, ...tooltip }
      }
    };
  }

  // testo con alone del colore della carta, leggibile sopra le linee
  // area: se passata, l'etichetta viene tenuta dentro il grafico (spostata sopra il punto)
  function label(ctx, text, x, y, color, align = 'left', base = 'middle', area = null) {
    ctx.save();
    ctx.font = '600 12px system-ui, sans-serif';
    if (area) {
      const w = ctx.measureText(text).width;
      if (align === 'right' && x - w < area.left + 2) { x = area.left + 2; align = 'left'; y -= 14; }
      if (align === 'left' && x + w > area.right - 2) { x = area.right - 2; align = 'right'; y -= 14; }
    }
    ctx.textAlign = align; ctx.textBaseline = base;
    ctx.lineWidth = 4; ctx.strokeStyle = palette.paper; ctx.strokeText(text, x, y);
    ctx.fillStyle = color; ctx.fillText(text, x, y);
    ctx.restore();
  }

  // ---------------------------------------------------------------- 1. caldaia
  function caldaia() {
    const ui = panel('caldaia',
      range('power', tr('Potenza della piastra', 'Hotplate power'), 250, 700, 400, 25) +
      range('water', tr('Acqua in caldaia', 'Water in the boiler'), 110, 150, 150, 5) + reset,
      { power: x => num(x, 0) + ' W', water: x => num(x, 0) + ' g' });
    if (!ui) return;
    const NAV = { water: [[10, 68.7], [120, 117.2]], coffee: [[50, 63.0], [120, 95.8]] };
    ui.mount(v => {
      const r = simulate({ power: v.power, water: v.water, dose: 15 });
      const s = r.summary, S = r.series;
      ui.results([
        [tr('Caldaia ai primi 10 g usciti', 'Boiler at first 10 g out'), deg(s.TwStart), tr('dopo ', 'after ') + mmss(s.tFirstRise)],
        [tr('Estratto, media', 'Extract, mean'), num(s.TbMean) + '\u00a0°C', tr('da 50 g al gorgoglio', '50 g to first gurgle')],
        [tr('Caldaia al primo gorgoglio', 'Boiler at first gurgle'), deg(s.TwEnd), tr('dopo ', 'after ') + mmss(s.tGurgle)],
        [tr('Pressione al gorgoglio', 'Pressure at first gurgle'), num(s.pEnd, 2) + ' bar', tr('assoluta', 'absolute')]
      ]);
      const pts = key => S.m.map((m, i) => ({ x: m, y: S[key][i] }));
      const ring = (lbl, data, color) => ({ type: 'scatter', label: lbl, data, borderColor: color,
        backgroundColor: palette.paper, pointRadius: 5.5, pointHoverRadius: 7, borderWidth: 2, pointStyle: 'circle' });
      const data = { datasets: [
        { type: 'line', label: tr('Acqua in caldaia', 'Water in the boiler'), data: pts('Tw'), borderColor: palette.water,
          backgroundColor: palette.water, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 3 },
        { type: 'line', label: tr('Estratto (pannello)', 'Extract (coffee bed)'), data: pts('Tb'), borderColor: palette.coffee,
          backgroundColor: palette.coffee, borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 3 },
        ring(tr('Navarini, 400 W e 150 g', 'Navarini, 400 W and 150 g'), NAV.water.map(([x, y]) => ({ x, y })), palette.water),
        ring('_navarini2', NAV.coffee.map(([x, y]) => ({ x, y })), palette.coffee)
      ] };
      const options = baseOptions(
        { min: 0, max: 140, label: tr('acqua già uscita dalla caldaia (g)', 'water already out of the boiler (g)'),
          ticks: { stepSize: 20 } },
        { min: 20, max: 140, label: '°C', ticks: { stepSize: 20 } },
        { callbacks: {
          title: ([p]) => num(p.parsed.x, 0) + tr(' g usciti', ' g out'),
          label: p => (p.dataset.label.startsWith('_') ? 'Navarini' : p.dataset.label) + ' · ' + num(p.parsed.y, 1) + ' °C' } });
      return { data, options };
    }, 'line', [{
      id: 'boiling', beforeDatasetsDraw(chart) {
        const { ctx, chartArea: a, scales: { y } } = chart;
        const py = y.getPixelForValue(100);
        ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = palette.muted; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(a.left, py); ctx.lineTo(a.right, py); ctx.stroke(); ctx.restore();
        label(ctx, tr('100 °C', '100 °C'), a.left + 6, py - 9, palette.muted);
      }
    }]);
  }

  // ---------------------------------------------------------------- 2. getto
  function jetProfile(r) {
    const S = r.series, n = S.bev.length;
    const end = S.bev[n - 1], step = 1;
    const interp = (key, b) => {          // cumulata di key in funzione della bevanda
      let i = S.bev.findIndex(v => v >= b);
      if (i <= 0) return i === 0 ? S[key][0] : S[key][n - 1];
      const f = (b - S.bev[i - 1]) / (S.bev[i] - S.bev[i - 1] || 1);
      return S[key][i - 1] + f * (S[key][i] - S[key][i - 1]);
    };
    const easy = [], hard = [];
    for (let b = 0; b + step <= end + 1e-9; b += step) {
      const e = (interp('easy', b + step) - interp('easy', b)) / step * 100;
      const h = (interp('hard', b + step) - interp('hard', b)) / step * 100;
      easy.push({ x: b + step / 2, y: e }); hard.push({ x: b + step / 2, y: h });
    }
    return { easy, hard };
  }

  function getto() {
    const ui = panel('getto',
      range('grind', tr('Macinatura (diametro medio)', 'Grind (mean diameter)'), 300, 700, 450, 25) +
      range('gurgle', tr('Lasciata gorgogliare', 'Left gurgling'), 0, 40, 0, 5) + reset,
      { grind: x => num(x, 0) + ' µm', gurgle: x => x ? num(x, 0) + ' s' : tr('no', 'no') });
    if (!ui) return;
    let gurgleAt = null, endAt = null;
    ui.mount(v => {
      const r = simulate({ grind: v.grind, gurgle: v.gurgle });
      const s = r.summary;
      gurgleAt = v.gurgle ? s.bevAtGurgle : null; endAt = s.bev;
      ui.results([
        [tr('In tazza', 'In the cup'), num(s.bev, 0) + ' g', tr('rapporto ', 'ratio ') + '1:' + num(s.ratio, 1)],
        [tr('Forza (TDS)', 'Strength (TDS)'), pct(s.TDS, 2)],
        [tr('Resa di estrazione', 'Extraction yield'), pct(s.EY)],
        [tr('Quota difficile', 'Hard fraction'), pct(s.hardShare, 0), tr('dei solidi in tazza', 'of the solids in the cup')]
      ]);
      const { easy, hard } = jetProfile(r);
      const area = (lbl, data, color, fill) => ({ label: lbl, data, borderColor: palette.paper, borderWidth: 1,
        backgroundColor: color, fill, pointRadius: 0, pointHoverRadius: 0, tension: 0.2 });
      const data = { datasets: [
        area(tr('Frazione facile', 'Easy fraction'), easy, palette.easy, 'origin'),
        area(tr('Frazione difficile', 'Hard fraction'), hard, palette.hard, '-1')
      ] };
      const options = baseOptions(
        { min: 0, max: 120, label: tr('bevanda già nel bricco (g)', 'brew already in the upper chamber (g)'), ticks: { stepSize: 20 } },
        { min: 0, suggestedMax: 12, stacked: true, label: tr('concentrazione del getto (TDS, %)', 'stream concentration (TDS, %)'),
          ticks: { stepSize: 2, callback: x => x + '%' } },
        { mode: 'index', callbacks: {
          title: ([p]) => Math.floor(p.parsed.x) + '–' + Math.ceil(p.parsed.x) + ' g',
          label: p => p.dataset.label + ' · ' + pct(p.raw.y, 2),
          footer: points => 'TDS ' + pct(points.reduce((sum, p) => sum + p.raw.y, 0), 2) },
          footerColor: palette.paper });
      options.scales.x.stacked = false;
      return { data, options };
    }, 'line', [{
      id: 'gurgle', beforeDatasetsDraw(chart) {
        if (gurgleAt == null) return;
        const { ctx, chartArea: a, scales: { x } } = chart;
        const x0 = x.getPixelForValue(gurgleAt), x1 = x.getPixelForValue(endAt);
        ctx.save(); ctx.fillStyle = palette.grid; ctx.globalAlpha = .55;
        ctx.fillRect(x0, a.top, Math.max(x1 - x0, 1), a.bottom - a.top); ctx.restore();
        label(ctx, tr('gorgoglio', 'gurgling'), Math.min(x0 + 5, a.right - 4), a.top + 12, palette.muted,
          x0 + 70 > a.right ? 'right' : 'left');
      }
    }]);
  }

  // ---------------------------------------------------------------- 3. manopole
  function manopole() {
    const ui = panel('manopole',
      range('dose', tr('Caffè nell’imbuto', 'Coffee in the funnel'), 8, 18, 15, 0.5) +
      range('grind', tr('Macinatura (diametro medio)', 'Grind (mean diameter)'), 300, 700, 450, 25) +
      range('water', tr('Acqua in caldaia', 'Water in the boiler'), 110, 150, 150, 5) +
      range('gurgle', tr('Lasciata gorgogliare', 'Left gurgling'), 0, 40, 0, 5) + reset,
      { dose: x => num(x, x % 1 ? 1 : 0) + ' g' + (x > 15 ? tr(' (solo simulazione)', ' (simulation only)') : ''),
        grind: x => num(x, 0) + ' µm', water: x => num(x, 0) + ' g',
        gurgle: x => x ? num(x, 0) + ' s' : tr('no', 'no') });
    if (!ui) return;
    // curve di riferimento: una manopola alla volta, calcolate a pezzi per non bloccare la pagina
    const knobs = [
      // ends: quale estremo etichettare e dove mettere il nome della manopola
      { key: 'dose', name: tr('dose', 'dose'), values: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], unit: ' g',
        ends: { lo: true, hi: false } },
      { key: 'grind', name: tr('macinatura', 'grind'), values: [300, 350, 400, 450, 500, 550, 600, 650, 700], unit: ' µm',
        ends: { lo: false, hi: true } },
      { key: 'water', name: tr('acqua', 'water'), values: [110, 115, 120, 125, 130, 135, 140, 145, 150], unit: ' g',
        ends: { lo: true, hi: null } }
    ];
    const curves = knobs.map(() => []);
    const std = simulate().summary;
    let update;
    const jobs = knobs.flatMap((k, ki) => k.values.map(val => [ki, val]));
    (function next() {
      if (!jobs.length) { update && update(); return; }
      const [ki, val] = jobs.shift();
      const s = simulate({ [knobs[ki].key]: val }).summary;
      curves[ki].push({ x: s.EY, y: s.TDS, v: val });
      setTimeout(next, 0);
    })();
    update = ui.mount(v => {
      const s = simulate({ dose: v.dose, grind: v.grind, water: v.water, gurgle: v.gurgle }).summary;
      ui.results([
        [tr('In tazza', 'In the cup') + ' · 1:' + num(s.ratio, 1), num(s.bev, 0) + ' g',
          tr('media del getto ', 'mean stream temperature ') + deg(s.TcupMean)],
        [tr('Forza (TDS)', 'Strength (TDS)'), pct(s.TDS, 2)],
        [tr('Resa di estrazione', 'Extraction yield'), pct(s.EY)],
        [tr('Quota difficile', 'Hard fraction'), pct(s.hardShare, 0), tr('dei solidi in tazza', 'of the solids in the cup')]
      ]);
      const ref = curves.map((c, i) => ({ type: 'line', label: '_' + knobs[i].name, data: c.slice().sort((a, b) => a.v - b.v),
        borderColor: palette.muted, backgroundColor: palette.muted, borderWidth: 1.2, pointRadius: 2,
        pointHoverRadius: 4, order: 3 }));
      const data = { datasets: [
        ...ref,
        { type: 'scatter', label: tr('Moka standard (15 g, 450 µm, 150 g)', 'Standard moka (15 g, 450 µm, 150 g)'),
          data: [{ x: std.EY, y: std.TDS }], borderColor: palette.ink, backgroundColor: palette.paper,
          pointRadius: 9, pointHoverRadius: 10, borderWidth: 2, order: 2 },
        { type: 'scatter', label: tr('La tua moka', 'Your moka'), data: [{ x: s.EY, y: s.TDS }],
          borderColor: palette.paper, backgroundColor: palette.coffee, pointRadius: 7, pointHoverRadius: 8,
          borderWidth: 2, order: 1 }
      ] };
      const options = baseOptions(
        { suggestedMin: 13, suggestedMax: 23.5, label: tr('resa di estrazione (EY, % del caffè)', 'extraction yield (EY, % of the coffee)'),
          ticks: { stepSize: 1, maxRotation: 0, autoSkipPadding: 10, callback: x => x + '%' } },
        { suggestedMin: 1, suggestedMax: 5.6, label: tr('forza in tazza (TDS, %)', 'strength in the cup (TDS, %)'),
          ticks: { stepSize: 1, callback: x => x + '%' } },
        { callbacks: {
          title: ([p]) => {
            const ds = p.dataset;
            if (!ds.label.startsWith('_')) return ds.label;
            const k = knobs[p.datasetIndex];
            return k.name + ' ' + num(ds.data[p.dataIndex].v, 0) + k.unit;
          },
          label: p => 'TDS ' + pct(p.parsed.y, 2) + ' · ' + tr('resa ', 'yield ') + pct(p.parsed.x) } });
      options.interaction = { mode: 'nearest', intersect: true };
      return { data, options };
    }, 'scatter', [{
      id: 'band', beforeDatasetsDraw(chart) {
        const { ctx, chartArea: a, scales: { x } } = chart;
        const x0 = Math.max(x.getPixelForValue(18), a.left), x1 = Math.min(x.getPixelForValue(22), a.right);
        ctx.save(); ctx.fillStyle = palette.band; ctx.fillRect(x0, a.top, x1 - x0, a.bottom - a.top); ctx.restore();
        if (x1 - x0 >= 90)
          label(ctx, tr('resa 18–22%', 'yield 18–22%'), (x0 + x1) / 2, a.top + 11, palette.muted, 'center');
      },
      afterDatasetsDraw(chart) {
        const { ctx, chartArea: area, scales: { x, y } } = chart;
        curves.forEach((c, i) => {
          if (c.length < knobs[i].values.length) return;
          const sorted = c.slice().sort((a, b) => a.v - b.v);
          const lo = sorted[0], hi = sorted[sorted.length - 1], k = knobs[i];
          const px = p => [x.getPixelForValue(p.x), y.getPixelForValue(p.y)];
          const [lx, ly] = px(lo), [hx, hy] = px(hi);
          const side = (p0, p1) => p0 < p1 ? 'right' : 'left';
          // ends.lo/hi: true = etichetta con il nome, false = solo il valore, null = nessuna etichetta
          if (k.ends.lo !== null) label(ctx, (k.ends.lo ? k.name + ' ' : '') + num(lo.v, 0) + k.unit,
            lx + (side(lx, hx) === 'right' ? -7 : 7), ly, palette.muted, side(lx, hx), 'middle', area);
          if (k.ends.hi !== null) label(ctx, (k.ends.hi ? k.name + ' ' : '') + num(hi.v, 0) + k.unit,
            hx + (side(hx, lx) === 'right' ? -7 : 7), hy, palette.muted, side(hx, lx), 'middle', area);
        });
      }
    }]);
  }

  theme();
  caldaia();
  getto();
  manopole();
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
})();
