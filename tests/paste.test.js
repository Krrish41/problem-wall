// What somebody pastes from LeetCode's progress page. The rows here are made up.
import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePaste } from '../src/web/paste.js';

const row = (date, number, title, level, result, tries) => [date, `${number}. ${title}`, level, result, tries].join('\n');
const page = [
  'Problems', 'Somebody', 'Easy 1 Med. 2 Hard 0', 'Practice History', 'Filter',
  row('2026.09.14', 20, 'Valid Parentheses', 'Easy', 'Accepted', 2),
  row('2026.09.13', 53, 'Maximum Subarray', 'Med.', 'Wrong Answer', 5),
  row('2026.09.12', 1, 'Two Sum', 'Easy', 'Accepted', 1),
  'Easy 0 Med. 0 Hard 0', 'Terms',
].join('\n');

test('rows are found between everything else', () => {
  const rows = parsePaste(page);
  assert.deepEqual(rows.map((r) => [r.number, r.level, r.solved, r.submissions]),
    [[1, 'Easy', true, 1], [20, 'Easy', true, 2], [53, 'Medium', false, 5]]);
  assert.equal(rows[0].last, '2026-09-12');
  assert.equal(rows[1].title, 'Valid Parentheses');
});

test('tabs and Windows line ends are read the same way', () => {
  assert.deepEqual(parsePaste(page.replaceAll('\n', '\t')), parsePaste(page));
  assert.deepEqual(parsePaste(page.replaceAll('\n', '\r\n')), parsePaste(page));
});

test('the same problem on two pages counts once, and solved wins', () => {
  const later = row('2026.10.01', 20, 'Valid Parentheses', 'Easy', 'Wrong Answer', 9);
  const again = row('2026.10.02', 53, 'Maximum Subarray', 'Med.', 'Accepted', 1);
  const rows = parsePaste([page, later, again, page].join('\n'));
  assert.equal(rows.length, 3);
  assert.deepEqual(rows.find((r) => r.number === 20), { number: 20, title: 'Valid Parentheses', level: 'Easy', solved: true, last: '2026-09-14', submissions: 2 });
  assert.equal(rows.find((r) => r.number === 53).solved, true);
});

test('rubbish and half rows break nothing', () => {
  assert.deepEqual(parsePaste(''), []);
  assert.deepEqual(parsePaste('hello\n<script>alert(1)</script>\n12. twelve'), []);
  const half = '2026.09.14\n7. Reverse Integer\n' + row('2026.09.13', 1, 'Two Sum', 'Easy', 'Accepted', 1);
  assert.deepEqual(parsePaste(half).map((r) => r.number), [1]);
});
