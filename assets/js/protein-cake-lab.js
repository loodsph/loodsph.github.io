(function () {
  'use strict';

  const root = document.getElementById('protein-cake-lab-widget');
  if (!root) return;
  const english = root.dataset.lang === 'en';
  const locale = english ? 'en-GB' : 'it-IT';
  const names = english
    ? ['Egg whites', 'Chocolate whey', 'Cornstarch', 'Perugina chips', 'Erythritol', 'Maltitol', 'Lemon juice']
    : ['Albumi', 'Whey cioccolato', 'Amido di mais', 'Gocce Perugina', 'Eritritolo', 'Maltitolo', 'Succo di limone'];
  const labels = english
    ? ['kcal', 'Protein', 'Non-polyol carbs', 'Polyols', 'Fat']
    : ['kcal', 'Proteine', 'Carboidrati non polioli', 'Polioli', 'Grassi'];

  // Original reference values from the author's calcolatore-tortino.html.
  // Quantity, slider maximum, then kcal / protein / non-polyol carbs / polyols / fat per 100 g.
  const data = [
    [200, 350, 43, 10.2, .7, 0, .2],
    [40, 100, 392, 68, 21, 0, 3.8],
    [10, 40, 353, .3, 87, 0, .1],
    [15, 50, 523, 6.8, 53.3, 0, 29.6],
    [5, 40, 0, 0, 0, 100, 0],
    [10, 40, 240, 0, 0, 100, 0],
    [15, 40, 22, .4, 6.9, 0, .2]
  ];
  const rows = data.map(row => row.slice());
  const get = id => root.querySelector('#pc-' + id);
  const format = value => value.toLocaleString(locale, { maximumFractionDigits: 1 });
  const nonnegative = value => Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0;
  const quantities = [];
  const fields = [];

  function input(type, value, label, max) {
    const element = document.createElement('input');
    element.type = type;
    element.setAttribute('aria-label', label);
    element.min = 0;
    // The limit goes first: a slider clamps its value to 100 until max is set.
    if (max) element.max = max;
    element.value = value;
    return element;
  }

  rows.forEach((row, i) => {
    const container = document.createElement('div');
    container.className = 'pc-ingredient';
    const control = document.createElement('div');
    const label = document.createElement('label');
    label.textContent = names[i];
    label.htmlFor = 'pc-slider-' + i;
    const slider = input('range', row[0], names[i] + (english ? ' grams' : ' grammi'), row[1]);
    slider.id = label.htmlFor;
    slider.step = 1;
    const number = input('number', row[0], names[i] + (english ? ' grams' : ' grammi'), row[1]);
    number.step = 1;
    control.append(label, slider);
    container.append(control, number);
    get('ingredients').append(container);
    quantities.push([slider, number]);

    function change(source, other) {
      row[0] = Math.min(row[1], nonnegative(source.value));
      other.value = row[0];
      update();
    }
    slider.addEventListener('input', () => change(slider, number));
    number.addEventListener('input', () => change(number, slider));
    number.addEventListener('change', () => { number.value = row[0]; });

    const tr = document.createElement('tr');
    const name = document.createElement('th');
    name.scope = 'row';
    name.textContent = names[i];
    tr.append(name);
    fields[i] = [];
    for (let j = 2; j < 7; j++) {
      const cell = document.createElement('td');
      const field = input('number', row[j], names[i] + ' ' + labels[j - 2]);
      field.step = .1;
      field.addEventListener('input', () => { row[j] = nonnegative(field.value); update(); });
      field.addEventListener('change', () => { field.value = row[j]; });
      cell.append(field);
      tr.append(cell);
      fields[i].push(field);
    }
    get('nutrition').append(tr);
  });

  function setQuantity(index, quantity) {
    rows[index][0] = quantity;
    quantities[index].forEach(element => { element.value = quantity; });
  }

  function bars(element, items, unit) {
    const max = Math.max(1, ...items.map(item => item[1]));
    element.replaceChildren();
    items.forEach(([label, value]) => {
      const row = document.createElement('div');
      row.className = 'pc-barrow';
      const text = document.createElement('span');
      text.textContent = label;
      const number = document.createElement('b');
      number.textContent = format(value) + ' ' + unit;
      text.append(number);
      const bar = document.createElement('div');
      bar.className = 'pc-bar';
      bar.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('i');
      fill.style.width = (100 * value / max) + '%';
      bar.append(fill);
      row.append(text, bar);
      element.append(row);
    });
  }

  function update() {
    const totals = [0, 0, 0, 0, 0];
    let weight = 0;
    rows.forEach(row => {
      weight += row[0];
      for (let j = 0; j < 5; j++) totals[j] += row[0] * row[j + 2] / 100;
    });
    const cooked = nonnegative(get('cooked').value);
    const mass = cooked || weight;
    const basis = cooked ? (english ? 'baked' : 'cotto') : (english ? 'before baking' : 'prima della cottura');
    const metrics = [
      [english ? 'Energy' : 'Energia', totals[0], 'kcal'],
      [labels[1], totals[1], 'g'],
      [english ? 'Non-polyol carbs' : 'Carb. non polioli', totals[2], 'g'],
      [labels[3], totals[3], 'g'],
      [labels[4], totals[4], 'g'],
      [english ? 'Ingredient weight' : 'Peso ingredienti', weight, 'g'],
      [labels[1] + ' / 100 kcal', totals[0] ? 100 * totals[1] / totals[0] : null, 'g'],
      [labels[1] + ' / 100 g ' + basis, mass ? 100 * totals[1] / mass : null, 'g'],
      [(english ? 'Energy' : 'Energia') + ' / 100 g', mass ? 100 * totals[0] / mass : null, 'kcal']
    ];
    get('metrics').replaceChildren();
    metrics.forEach(([label, value, unit]) => {
      const stat = document.createElement('div');
      stat.className = 'pc-stat';
      stat.textContent = label;
      const number = document.createElement('strong');
      number.textContent = value === null ? '—' : format(value) + ' ' + unit;
      stat.append(number);
      get('metrics').append(stat);
    });
    bars(get('macros'), labels.slice(1).map((label, i) => [label, totals[i + 1]]), 'g');
    bars(get('energy'), rows.map((row, i) => [names[i], row[0] * row[2] / 100]).sort((a, b) => b[1] - a[1]), 'kcal');
  }

  get('cooked').addEventListener('input', update);
  get('reset').addEventListener('click', () => {
    data.forEach((row, i) => setQuantity(i, row[0]));
    get('cooked').value = '';
    update();
  });
  get('no-starch').addEventListener('click', () => { setQuantity(2, 0); update(); });
  get('no-chips').addEventListener('click', () => { setQuantity(3, 0); update(); });
  get('reset-nutrition').addEventListener('click', () => {
    data.forEach((row, i) => {
      for (let j = 2; j < 7; j++) {
        rows[i][j] = row[j];
        fields[i][j - 2].value = row[j];
      }
    });
    update();
  });
  update();
  root.querySelector('.pc-layout').hidden = false;
  root.querySelector('.pc-editor').hidden = false;
})();
