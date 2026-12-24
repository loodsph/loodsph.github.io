const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Exercise the actual article script without running its rendering loop.
const source = fs.readFileSync(path.join(__dirname, '../_includes/neural-simulator.html'), 'utf8');
function simulate(check) {
  const elements = new Map();
  const document = {
    getElementById(id) {
      if (!elements.has(id)) elements.set(id, {
        width: 400, height: 400,
        getContext() { return {}; },
        getBoundingClientRect() { return {left:20, top:30, width:200, height:200}; },
        addEventListener(event, fn) { this[event] = fn; },
        classList: {add() {}, remove() {}}
      });
      return elements.get(id);
    }
  };
  const script = source.replace(/<\/?script>/g, '')
    .replace('initBrain();updateUI();renderEditor();loop();', 'initBrain();updateUI();\n' + check);
  vm.runInNewContext(script, {document, assert});
}

test('Il bersaglio usa le coordinate del canvas anche su uno schermo piccolo', () => {
  simulate(`
    assert.match(lSingle.className, /active-batch/);
    simCanvas.pointerdown({clientX:170, clientY:80});
    assert.equal(target.x, 300);
    assert.equal(target.y, 100);
    assert.equal(brain.weights.flat().length, 32);
    assert.equal(brain.biases.flat().length, 10);
  `);
});

test('Il gradiente medio di un batch non dipende dall’ordine dei bersagli', () => {
  simulate(`
    const points = [{x:110,y:90}, {x:270,y:170}, {x:160,y:220}];
    genBatch = () => points;
    const start = brain.clone();
    trainBatchBP(1);
    const params = net => net.weights.flat().concat(net.biases.flat());
    const first = params(brain);
    assert.notDeepEqual(first, params(start));
    points.reverse();
    brain = start;
    trainBatchBP(1);
    params(brain).forEach((value,i) => assert.ok(Math.abs(value - first[i]) < 1e-12));
  `);
});

test('Un batch facile non blocca la selezione sul batch successivo', () => {
  simulate(`
    let batch = 0;
    genBatch = size => Array.from({length:size}, () => ({round:batch}));
    bestBrain.rank = 0;
    NeuralNetwork.prototype.mutate = function () { this.rank = bestBrain.rank + 1; };
    distance = (net, point) => point.round === 0 ? 1 - net.rank : 100 - net.rank;
    trainBatchEvo(1);
    assert.equal(batchLoss, 0);
    batch++;
    trainBatchEvo(1);
    assert.equal(bestBrain.rank, 2);
    assert.equal(batchLoss, 98);
    bsInput.input({target:{value:'4'}});
    trainBatchEvo(1);
    assert.equal(batchTargets.length, 4);
    assert.equal(batchLoss, 97);
  `);
});
