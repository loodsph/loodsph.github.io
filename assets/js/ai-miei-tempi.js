// Both translations use the same models, survey counts and Chart.js configuration.
(() => {
  'use strict';
  const first = document.getElementById('amt-horace');
  if (!first || !window.Chart) return;
  const en = first.lang === 'en';
  const tr = (it, english) => en ? english : it;
  const locale = tr('it-IT', 'en-US');
  const number = (x, digits = 1) => x.toLocaleString(locale, {
    minimumFractionDigits: digits, maximumFractionDigits: digits
  });
  const percent = x => number(x) + '%';
  const years = x => number(x, 0) + (x === 1 ? tr(' anno', ' year') : tr(' anni', ' years'));
  const reset = '<button type="button" class="amt-reset">' + tr('Ripristina', 'Reset') + '</button>';
  const redraw = [];
  const palette = {};

  function theme() {
    const css = getComputedStyle(first);
    for (const key of ['ink', 'muted', 'grid', 'paper', 'rust', 'teal', 'blue']) {
      palette[key] = css.getPropertyValue('--amt-' + key).trim();
    }
    redraw.forEach(update => update());
  }

  function range(name, label, min, max, value, step = 1) {
    return `<label class="amt-range"><span>${label}</span><output></output>
      <input type="range" name="${name}" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
  }

  function panel(id, controls) {
    const root = document.getElementById('amt-' + id);
    const find = selector => root.querySelector(selector);
    find('.amt-controls').innerHTML = controls;
    const value = (name, format) => {
      const field = find('[name="' + name + '"]');
      const x = field.valueAsNumber;
      const text = format(x);
      field.previousElementSibling.textContent = text;
      field.setAttribute('aria-valuetext', text);
      return x;
    };
    function results(entries) {
      find('.amt-results').innerHTML = entries.map(([label, amount]) =>
        `<div><span>${label}</span><strong>${amount}</strong></div>`).join('');
    }
    function plot(configure, plugins = []) {
      const canvas = find('canvas');
      const body = find('.amt-body');
      body.hidden = false;
      let chart;
      function update() {
        const { data, options } = configure();
        if (chart) {
          chart.data = data;
          chart.options = options;
          chart.update('none');
        } else {
          chart = new Chart(canvas, { type: 'line', data, options, plugins });
        }
      }
      find('.amt-controls').addEventListener('input', update);
      const button = find('.amt-reset');
      if (button) button.onclick = () => {
        for (const field of root.querySelectorAll('input')) {
          field.value = field.defaultValue;
          field.checked = field.defaultChecked;
        }
        update();
      };
      update();
      redraw.push(update);
      find('.amt-fallback').hidden = true;
    }
    return { find, results, value, plot };
  }

  function line(label, data, color, extra = {}) {
    return { label, data, borderColor: color, backgroundColor: color,
      borderWidth: 2.5, pointRadius: 0, pointHoverRadius: 4, ...extra };
  }

  // Keep both ends visible and leave room for the translated year labels.
  function timeline(start, end, format, inside, compact) {
    return {
      type: 'linear', min: start, max: end, grid: { display: false },
      afterBuildTicks(axis) {
        const middle = axis.chart.width < 460 ? compact : inside;
        axis.ticks = [start, ...middle, end].map(value => ({ value }));
      },
      ticks: { autoSkip: false, maxRotation: 0, callback: format }
    };
  }

  function options(x, callbacks, legend = true) {
    const { ink, muted, grid, paper } = palette;
    return {
      animation: false, responsive: true, maintainAspectRatio: false, locale,
      interaction: { mode: 'index', intersect: false, axis: 'x' },
      scales: {
        x: { ...x, border: { color: grid }, ticks: { color: muted, ...x.ticks } },
        y: { min: 0, max: 100, border: { display: false }, grid: { color: grid },
          ticks: { color: muted, stepSize: 20, callback: v => v + '%' } }
      },
      plugins: {
        legend: { display: legend, position: 'bottom', onClick: null,
          labels: { color: ink, boxWidth: 18, boxHeight: 2, padding: 14 } },
        tooltip: { backgroundColor: ink, titleColor: paper, bodyColor: paper, callbacks }
      }
    };
  }

  function horace() {
    const ui = panel('horace',
      range('rate', tr('Perdita per generazione', 'Loss per generation'), 0, 10, 5, 0.1) +
      range('generation', tr('Durata di una generazione', 'Generation length'), 15, 40, 25) +
      `<label class="amt-log"><input type="checkbox" name="log"> ${tr('Scala logaritmica', 'Logarithmic scale')}</label>` + reset);
    // Astronomical year 0 = 1 BC. There is no year 0 in the displayed calendar.
    const start = -799;
    const end = new Date().getFullYear();
    const year = x => x <= 0 ? (1 - x) + tr(' a.C.', ' BC') : String(x);
    const unit = x => (x < 0.001 ? x.toExponential(2).replace('.', tr(',', '.')) : number(x, x < 1 ? 3 : 2)) + ' Or';
    const label = tr('Moralità residua', 'Remaining morality');
    const gen = tr('Generazioni', 'Generations');
    ui.plot(() => {
      const r = ui.value('rate', percent) / 100;
      const duration = ui.value('generation', years);
      const generations = x => (x - start) / duration;
      const remaining = x => 100 * (1 - r) ** generations(x);
      const last = remaining(end);
      ui.results([
        [gen, number(generations(end))], [label, unit(last)],
        [tr('Moralità perduta', 'Morality lost'), last < 0.05 ? '> ' + percent(99.9) : percent(100 - last)],
        [tr('Dimezzamento', 'Half-life'), r === 0 ? tr('Mai', 'Never') : years(-duration * Math.LN2 / Math.log1p(-r))]
      ]);
      const opts = options(timeline(start, end, year, [1, 500, 1000, 1500], [1, 1000]), {
        title: ([p]) => year(p.parsed.x),
        label: p => [gen + ' · ' + number(generations(p.parsed.x)), label + ' · ' + unit(p.parsed.y)]
      }, false);
      const log = ui.find('[name="log"]').checked;
      const y = opts.scales.y;
      y.title = { display: true, text: label + ' (Or)', color: palette.ink };
      y.ticks.callback = v => number(v, 0);
      if (log) {
        y.type = 'logarithmic';
        y.min = 10 ** Math.min(1, Math.floor(Math.log10(last)));
        y.afterBuildTicks = axis => { axis.ticks = axis.ticks.filter(tick => tick.major); };
        y.ticks = { color: palette.muted, callback: v => v < 0.001 ? v.toExponential(0) : v.toLocaleString(locale) };
      }
      const data = Array.from({ length: end - start + 1 }, (_, i) => ({ x: start + i, y: remaining(start + i) }));
      return { data: { datasets: [line(label, data, palette.rust, { parsing: false, tension: 0.1, clip: 2 })] }, options: opts };
    });
  }

  function memory() {
    const presets = [
      [tr('Osservatore imparziale', 'Unbiased observer'), 1, 30, 30],
      [tr('Solo distorsione informativa', 'Biased exposure only'), 10, 30, 30],
      [tr('Solo distorsione della memoria', 'Biased memory only'), 1, 30, 10],
      [tr('Entrambi i bias', 'Both biases'), 10, 30, 10],
      [tr('Pessimista nostalgico', 'Nostalgic pessimist'), 20, 50, 5],
      [tr('Memoria invertita', 'Reversed memory bias'), 10, 10, 30]
    ];
    const ui = panel('memory',
      `<label class="amt-presets">${tr('Osservatore', 'Observer')}
        <select name="preset">
          <option value="-1" disabled>${tr('Personalizzato', 'Custom')}</option>
          ${presets.map(([label], i) => `<option value="${i}">${label}</option>`).join('')}
        </select></label>` +
      range('positive', tr('Interazioni positive', 'Positive interactions'), 10, 99, 90) +
      range('bias', tr('Sovraesposizione al negativo', 'Exposure to bad news'), 1, 30, 10) +
      range('good', tr('Emivita dei ricordi positivi', 'Half-life of positive memories'), 1, 100, 30) +
      range('bad', tr('Emivita dei ricordi negativi', 'Half-life of negative memories'), 1, 100, 10) +
      range('period', tr('Periodo osservato', 'Period observed'), 10, 80, 50) + reset);
    const select = ui.find('select');
    select.oninput = () => {
      const [, b, good, bad] = presets[select.value];
      ui.find('[name="bias"]').value = b;
      ui.find('[name="good"]').value = good;
      ui.find('[name="bad"]').value = bad;
    };
    const ago = x => x === 0 ? tr('Oggi', 'Today') : years(-x) + tr(' fa', ' ago');
    const actual = tr('Reale', 'Actual');
    const observed = tr('Percepita allora', 'Perceived at the time');
    const recalled = tr('Ricostruita oggi', 'Recalled today');
    ui.plot(() => {
      const p = ui.value('positive', x => x + '%') / 100;
      const b = ui.value('bias', x => x + '×');
      const good = ui.value('good', years);
      const bad = ui.value('bad', years);
      const period = ui.value('period', years);
      select.value = presets.findIndex(([, bias, pos, neg]) => bias === b && pos === good && neg === bad);
      // Divide numerator and denominator by the positive weight. Age t runs down to 0.
      const difference = Math.LN2 / bad - Math.LN2 / good;
      const perception = t => 100 * p / (p + b * (1 - p) * Math.exp(-difference * t));
      const today = perception(0);
      const decline = perception(period) - today;
      ui.results([
        [tr('Moralità reale', 'Actual morality'), percent(p * 100)],
        [tr('Percepita oggi', 'Perceived today'), percent(today)],
        [ago(-period), percent(perception(period))],
        [decline < 0 ? tr('Miglioramento apparente', 'Apparent improvement') : tr('Declino apparente', 'Apparent decline'),
          number(Math.abs(decline)) + ' pp']
      ]);
      const points = fn => Array.from({ length: period + 1 }, (_, i) => ({ x: i - period, y: fn(period - i) }));
      const ticks = [3, 2, 1].map(n => -Math.round(period * n / 4));
      const opts = options(timeline(-period, 0, ago, ticks, [ticks[1]]), {
        title: ([p]) => ago(p.parsed.x),
        label: p => p.dataset.label + ' · ' + percent(p.parsed.y)
      });
      const datasets = [
        line(actual, points(() => p * 100), palette.teal, { borderWidth: 4, order: 3 }),
        line(observed, points(() => today), palette.blue, { borderDash: [8, 5], order: 2 }),
        line(recalled, points(perception), palette.rust, { order: 1, borderWidth: 2.5 })
      ];
      return { data: { datasets }, options: opts };
    });
  }

  // NORC GSS 1972–2024 R3a. HELPFUL through 2018, unweighted counts by
  // year: try to help / depends / look out for themselves. Omit missing answers.
  // S3 row 55 skips 1989 in its year list, but its N includes those 1,029 replies.
  const gss = [
    [1972, 749, 100, 740], [1973, 702, 56, 739], [1975, 836, 99, 545],
    [1976, 646, 91, 756], [1978, 907, 80, 536], [1980, 714, 64, 678],
    [1983, 917, 68, 603], [1984, 763, 54, 650], [1986, 817, 76, 565],
    [1987, 787, 81, 935], [1988, 494, 46, 448], [1989, 518, 52, 459],
    [1990, 464, 55, 372], [1991, 496, 72, 436], [1993, 551, 60, 431],
    [1994, 932, 128, 935], [1996, 833, 138, 940], [1998, 911, 176, 815],
    [2000, 866, 166, 851], [2002, 431, 88, 391], [2004, 438, 76, 359],
    [2006, 867, 194, 924], [2008, 621, 118, 624], [2010, 647, 135, 588],
    [2012, 618, 98, 612], [2014, 795, 145, 742], [2016, 917, 137, 892],
    [2018, 717, 142, 694]
  ].map(([year, ...counts]) => {
    const n = counts.reduce((a, b) => a + b);
    return { year, n, shares: counts.map(c => 100 * c / n) };
  });

  function marker(chart, value, dashed) {
    const { ctx, scales, chartArea } = chart;
    const x = scales.x.getPixelForValue(value);
    ctx.save();
    ctx.strokeStyle = palette.muted;
    ctx.setLineDash(dashed ? [5, 5] : []);
    ctx.beginPath();
    ctx.moveTo(x, chartArea.top);
    ctx.lineTo(x, chartArea.bottom);
    ctx.stroke();
    ctx.restore();
  }

  function survey() {
    const ui = panel('gss', range('wave', tr('Anno del sondaggio', 'Survey year'), 0, gss.length - 1, gss.length - 1));
    const series = [tr('Aiutano gli altri', 'Try to help'), tr('Dipende', 'It depends'), tr('Pensano a sé', 'Look out for themselves')];
    const slider = ui.find('input');
    ui.plot(() => {
      const current = ui.value('wave', i => String(gss[i].year));
      const { shares, n } = gss[current];
      ui.results([...series.map((label, i) => [label, percent(shares[i])]), [tr('Risposte', 'Responses'), number(n, 0)]]);
      const opts = options(timeline(1972, 2018, String, [1980, 1990, 2000, 2010], [1994]), {
        title: ([p]) => p.parsed.x + ' · n = ' + number(gss[p.dataIndex].n, 0),
        label: p => p.dataset.label + ' · ' + percent(p.parsed.y)
      });
      opts.onClick = (event, elements) => {
        if (!elements.length) return;
        slider.value = elements[0].index;
        slider.dispatchEvent(new Event('input', { bubbles: true }));
      };
      const colors = [palette.teal, palette.blue, palette.rust];
      const datasets = series.map((label, i) =>
        line(label, gss.map(row => ({ x: row.year, y: row.shares[i] })), colors[i], {
          pointRadius: gss.map((_, j) => j === current ? 5 : 2),
          pointStyle: ['circle', 'rectRot', 'triangle'][i], borderWidth: 2, clip: 8
        }));
      return { data: { datasets }, options: opts };
    }, [{ id: 'wave', beforeDatasetsDraw: chart => marker(chart, gss[slider.value].year, false) }]);
  }

  // OSF t83zy, study5b.R, "plot": estimated means and their 95% CIs.
  // These are NOT the intervals for pairwise contrasts in the paper.
  // Frequencies of ratings 1–7 after the script's exclusions in study5b.csv.
  // Bandwidth = R's bw.nrd0 on each group, as used by geom_violin.
  const birth = [
    { mean: 5.05, low: 4.92, high: 5.18, counts: [12, 12, 41, 65, 81, 102, 74], bw: 0.40797 },
    { mean: 5.14, low: 5.01, high: 5.27, counts: [3, 15, 41, 50, 105, 102, 71], bw: 0.38735 },
    { mean: 5.13, low: 5.00, high: 5.26, counts: [1, 10, 24, 72, 121, 113, 46], bw: 0.33049 },
    { mean: 4.96, low: 4.82, high: 5.09, counts: [4, 8, 20, 60, 136, 93, 28], bw: 0.32799 },
    { mean: 4.27, low: 4.14, high: 4.41, counts: [10, 17, 62, 117, 140, 31, 10], bw: 0.20398 }
  ];
  const densities = birth.map(({ counts, bw }) => {
    const n = counts.reduce((a, b) => a + b);
    return Array.from({ length: 241 }, (_, j) =>
      counts.reduce((sum, c, i) => sum + c * Math.exp(-0.5 * ((j / 40 - i) / bw) ** 2), 0) / (n * bw));
  });
  const peak = Math.max(...densities.flat());

  function violins(chart, showResponses) {
    const { ctx, scales: { x, y }, chartArea } = chart;
    const width = chartArea.width / birth.length;
    const px = rating => y.getPixelForValue(rating);
    marker(chart, 2, true);
    ctx.save();
    birth.forEach(({ mean, low, high }, index) => {
      const cx = x.getPixelForValue(index);
      const color = index < 2 ? palette.teal : palette.rust;
      ctx.fillStyle = ctx.strokeStyle = color;
      ctx.beginPath();
      for (const side of [-1, 1]) {
        densities[index].forEach((_, j) => {
          const k = side === 1 ? 240 - j : j;
          ctx.lineTo(cx + side * width * 0.43 * densities[index][k] / peak, px(1 + k / 40));
        });
      }
      ctx.closePath();
      ctx.globalAlpha = 0.18;
      ctx.fill();
      ctx.globalAlpha = 0.8;
      ctx.stroke();
      if (showResponses) {
        // Jitter is for display only. Each dot stands for one recorded answer.
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = palette.ink;
        birth[index].counts.forEach((count, i) => {
          for (let j = 1; j <= count; j++) {
            const dx = (j * 0.754877666 % 1 - 0.5) * 0.4 * width;
            const dy = (j * 0.569840291 % 1 - 0.5) * 0.4;
            ctx.beginPath();
            ctx.arc(cx + dx, px(1 + i + dy), Math.min(1.9, width / 48), 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }
      ctx.globalAlpha = 1;
      ctx.lineWidth = 2;
      ctx.strokeStyle = ctx.fillStyle = palette.ink;
      ctx.beginPath();
      ctx.moveTo(cx, px(low));
      ctx.lineTo(cx, px(high));
      for (const value of [low, high]) {
        ctx.moveTo(cx - width * 0.16, px(value));
        ctx.lineTo(cx + width * 0.16, px(value));
      }
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.font = 'bold 12px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText(number(mean, 2), cx, px(high) - 11);
    });
    ctx.restore();
  }

  function study5b() {
    const labels = [tr('−40 anni', '−40 yrs'), tr('−20 anni', '−20 yrs'), tr('Nascita', 'Birth'), tr('20 anni', 'Age 20'), '2021'];
    const ui = panel('birth', `<label class="amt-log"><input type="checkbox" name="dots" checked>
      ${tr('Mostra le singole risposte', 'Show individual responses')}</label>`);
    const ci = tr('IC 95%', '95% CI');
    const interval = row => number(row.low, 2) + '–' + number(row.high, 2);
    ui.plot(() => {
      ui.results(birth.map((row, i) => [labels[i], number(row.mean, 2) + '<small>' + ci + ' <br>' + interval(row) + '</small>']));
      const opts = options({
        type: 'category', offset: true, grid: { display: false },
        ticks: { autoSkip: false, maxRotation: 0, callback: i => labels[i].split(' ') }
      }, {
        title: ([p]) => labels[p.dataIndex],
        label: p => [
          tr('Media', 'Mean') + ' · ' + number(p.parsed.y, 2),
          ci + ' · ' + interval(birth[p.dataIndex]),
          'n = ' + birth[p.dataIndex].counts.reduce((a, b) => a + b)
        ]
      }, false);
      Object.assign(opts.scales.y, { min: 1, max: 7, ticks: { color: palette.muted, stepSize: 1 } });
      const data = { labels, datasets: [line(tr('Media', 'Mean'), birth.map(d => d.mean), palette.ink,
        { showLine: false, pointRadius: 3.5, pointHoverRadius: 5, borderWidth: 0 })] };
      return { data, options: opts };
    }, [{ id: 'distributions', beforeDatasetsDraw: chart => violins(chart, ui.find('[name="dots"]').checked) }]);
  }

  theme();
  horace();
  survey();
  memory();
  study5b();
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
})();
