// Eseguire dalla radice del sito con node --test _tests/moka-model.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const { simulate, GEO } = require('../assets/js/moka-model.js');

test('La ricetta standard riproduce i valori riportati nel post', () => {
  const { summary: s } = simulate();
  assert.equal(Math.round(s.bev), 83);
  assert.equal(s.TDS.toFixed(2), '3.56');
  assert.equal(s.EY.toFixed(1), '19.7');
  assert.equal(Math.round(s.TwStart), 70);
  assert.equal(Math.round(s.TwEnd), 117);
  assert.equal(s.TbMean.toFixed(1), '80.5');
  assert.equal(Math.round(s.TcupMean), 78);
});

test('I cursori riproducono gli esempi di acqua, macinatura e potenza', () => {
  assert.equal(simulate({ water: 120 }).summary.TbMean.toFixed(1), '66.5');
  assert.equal(simulate({ grind: 300 }).summary.EY.toFixed(1), '21.9');
  assert.equal(simulate({ grind: 700 }).summary.EY.toFixed(1), '14.7');
  assert.equal(Math.round(simulate({ power: 600 }).summary.TwEnd - 120.6), 4);
});

test('L’acqua uscita resta nel pannello o finisce in tazza, anche nei passi parziali', () => {
  for (const options of [
    {}, { power: 700, water: 135 }, { dose: 8, grind: 700 },
    { dose: 18, grind: 300, water: 110 }, { dt: 0.07, gurgle: 40 }
  ]) {
    const { series, mImb, opts, summary: s } = simulate(options);
    for (let i = 0; i < series.t.length; i++) {
      const water = series.bev[i] - series.easy[i] - series.hard[i];
      assert.ok(Math.abs(water - Math.max(0, series.m[i] - mImb)) < 1e-8);
      if (i > 0) assert.ok(series.t[i] > series.t[i - 1]);
    }
    const extra = 28 * (1 - Math.exp(-opts.gurgle / 15));
    assert.ok(Math.abs(series.m.at(-1) - (opts.water - GEO.m_residual + extra)) < 1e-8);
    assert.ok(Math.abs(s.TDS * s.bev / opts.dose - s.EY) < 1e-8);
  }
});

test('Il gorgoglio aggiunge bevanda solo dopo la fine della fase regolare', () => {
  const standard = simulate().summary;
  const extended = simulate({ gurgle: 40 }).summary;
  assert.equal(extended.bevAtGurgle, standard.bev);
  assert.equal(extended.tGurgle, standard.tGurgle);
  assert.equal(Math.round(extended.bev), 109);
  assert.equal(extended.TDS.toFixed(1), '2.9');
  assert.equal(extended.EY.toFixed(1), '20.8');
  assert.equal(Math.round(extended.hardShare), 15);
});
