// La spirale delle ferite: ogni quinta casella è una ferita drammatica (stella).
const test = require('node:test');
const assert = require('node:assert/strict');
const estrai = require('./estrai');
const { getStarIdx, starPts } = estrai(['getStarIdx', 'starPts']);

test('una stella ogni cinque ferite', () => {
  assert.deepEqual([...getStarIdx(20)], [4, 9, 14, 19]);
  assert.deepEqual([...getStarIdx(25)], [4, 9, 14, 19, 24]);
});

test('la stella ha dieci vertici alla distanza giusta dal centro', () => {
  const punti = starPts(100, 100, 20, 8).split(' ').map((p) => p.split(',').map(Number));
  assert.equal(punti.length, 10);
  punti.forEach(([x, y], i) => assert.ok(Math.abs(Math.hypot(x - 100, y - 100) - (i % 2 ? 8 : 20)) < 0.2));
});
