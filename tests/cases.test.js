// 実行: node tests/cases.test.js
const assert = require('assert');
const { CASES } = require('../app/src/main/assets/cases.js');
const { SCENES, MARKS, scene } = require('../app/src/main/assets/scenes.js');
const ruby = (t, w) => {
  const rest = t.replace(/\{[^|{}]+\|[ぁ-んー]+\}/g, '');
  assert(!/[一-龠々{}|]/.test(rest), `ふりがながない: ${w} ${rest}`);
};
assert.strictEqual(CASES.length, 14);
assert.strictEqual(CASES.filter(c => c.free).length, 1);
assert.strictEqual(new Set(CASES.map(c => c.id)).size, 14);
for (const c of CASES) {
  assert(SCENES[c.id] && MARKS[c.mark], c.id);
  assert.strictEqual(c.pages.length, 12, c.id);
  assert(c.pages[11].endsWith('おしまい。'), c.id);
  const len = c.pages.map(p => p.replace(/\{([^|]+)\|[^}]+\}/g, '$1').length), sum = len.reduce((a, b) => a + b);
  assert(sum >= 1300 && sum <= 1600 && Math.max(...len) <= 140, `お話の長さ: ${c.id} ${sum} ${Math.max(...len)}`);
  assert(c.from >= 1 && c.from <= 4, c.id);
  assert.strictEqual(c.clues.length, 3, c.id);
  for (const [x, y, r] of c.clues) assert(r >= 28 && x > 0 && x < 400 && y > 0 && y < 260, c.id);
  for (const list of [c.times, c.acts]) {
    assert.strictEqual(list.length, 3, c.id);
    assert.strictEqual(list.filter(a => !a[1]).length, 1, `正解は1つ: ${c.id}`);
  }
  assert(c.acts.some(a => a[0].includes('あと1ページ')), `誘惑の選択肢: ${c.id}`);
  assert(c.acts.some(a => (a[1] || '').includes('よい{術|じゅつ}')), `よい術の選択肢: ${c.id}`);
  const right = c.acts.find(a => !a[1])[0];
  assert.strictEqual(right.includes('あと1ページ'), !!c.free, c.id);
  for (const t of [c.book, ...c.pages, c.early, ...c.clues.map(q => q[3]), ...c.times.flat(), c.actAsk, ...c.acts.flat(), c.done, c.later, ...c.missed]) ruby(t, c.id);
  let before = '';
  for (let n = 0; n < 8; n++) {
    const s = scene(c.id, n, n < 6 ? 'read' : '');
    assert(!/undefined|NaN/.test(s), `${c.id} ${n}`);
    assert(s !== before, `${c.id} の段階 ${n} が前と同じ絵`); before = s;
  }
}
console.log('OK', CASES.length);
