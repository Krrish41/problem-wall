// The website's list of events: replay, bringing two lists together, and reading a file.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileText, merge, pack, readEvents, replay, summary, unpack } from '../src/web/events.js';

const at = (hour) => Date.parse(`2027-01-01T${String(hour).padStart(2, '0')}:00:00Z`);
const day = { id: 'day-1', type: 'day', at: at(9), date: '2027-01-01', planDay: 1, slots: [{ number: 876, role: 'warm-up' }] };
const tick = {
  id: 'tick-1', type: 'tick', at: at(10), number: 876, date: '2027-01-01',
  result: 'solved', seconds: 600, hints: 1, tries: 2, note: 'middle of an even list',
};
const past = {
  id: 'past-61', type: 'past', at: at(1), number: 61, last: '2026-05-01', solved: false, submissions: 3,
  title: 'Rotate List', level: 'Medium', slug: 'rotate-list', topic: 'linked-list', tags: ['linked-list'],
};

test('a tick ends the timer and the hints of its problem', () => {
  const { progress } = replay([
    day,
    { id: 'a', type: 'timer', at: at(9), number: 876, seconds: 0, since: at(9) },
    { id: 'b', type: 'hint', at: at(9), number: 876, n: 1 },
    tick,
  ]);
  const rec = progress.problems[876];
  assert.equal(rec.attempts.length, 1);
  assert.deepEqual(rec.timer, { seconds: 0, since: null });
  assert.equal(rec.hints, 0);
});

test('taking a tick back gives the time and the hints back', () => {
  const { progress } = replay([day, tick, { id: 'u', type: 'undo', at: at(11), number: 876, ref: 'tick-1' }]);
  assert.equal(progress.problems[876].attempts.length, 0);
  assert.deepEqual(progress.problems[876].timer, { seconds: 600, since: null });
  assert.equal(progress.problems[876].hints, 1);
});

test('two lists come together without doubles, and the first day of a date wins', () => {
  const other = { ...day, id: 'day-other', at: at(12), slots: [{ number: 1, role: 'mix' }] };
  const both = merge([other, past], [day, tick, past]);
  assert.deepEqual(both.map((e) => e.id), ['past-61', 'day-1', 'tick-1', 'day-other']);
  assert.equal(replay(both).progress.days['2027-01-01'].slots[0].number, 876);
  assert.equal(merge(both, both).length, both.length);
  assert.deepEqual(summary(both), { days: 1, ticks: 1, solved: 1 });
});

test('a saved file comes back as it was', () => {
  assert.deepEqual(readEvents(fileText([past, day, tick], at(12))), [past, day, tick]);
});

// The first release of the website wrote this. Whatever changes, it has to stay readable.
test('progress from the first release is read, in the browser and from a file', () => {
  const text = readFileSync(new URL('./fixtures/saved-first-release.json', import.meta.url), 'utf8');
  const events = readEvents(text);
  assert.deepEqual(unpack(JSON.stringify(events)), events, 'the bare list in the browser');
  assert.deepEqual(unpack(pack(events)), events, 'the present shape');
  const { progress, history } = replay(events);
  assert.equal(progress.days['2027-01-01'].slots.length, 5);
  assert.equal(progress.problems[876].attempts[0].result, 'solved');
  assert.equal(progress.problems[141].attempts.length, 0);
  assert.equal(progress.lessons[1], '2027-01-01');
  assert.equal(history[0].number, 206);
});

test('damaged or newer progress is never taken for empty', () => {
  assert.throws(() => unpack('{"version":9,"events":[]}'), /newer/);
  for (const saved of ['nonsense', '{}', '42', 'null']) assert.throws(() => unpack(saved), /damaged/);
});

test('a file with one damaged entry is refused as a whole', () => {
  const bad = [
    'nonsense',
    '{"app":"other","version":2,"events":[]}',
    fileText([day, { ...tick, result: 'won' }], 0),
    fileText([{ ...past, slug: '../x' }], 0),
    fileText([{ ...tick, type: 'constructor' }], 0),
    fileText([{ ...tick, seconds: -1 }], 0),
  ];
  for (const content of bad) assert.throws(() => readEvents(content), /Problem Wall file|damaged/);
});

const day2 = { ...day, id: 'day-2', at: at(14), slots: [{ number: 141, role: 'topic' }] };

test('solved before is taken from the newest word, and a day of only such problems gives way', () => {
  const solved = { ...past, id: 'past-876', at: at(13), number: 876, solved: true, title: 'Middle of the Linked List', level: 'Easy', slug: 'middle-of-the-linked-list' };
  assert.deepEqual([...replay([past, solved]).progress.before], [876]);
  assert.equal(replay([day, solved, day2]).progress.days['2027-01-01'].slots[0].number, 141);
  assert.equal(replay([day, tick, solved, day2]).progress.days['2027-01-01'].slots[0].number, 876, 'a ticked day stays');
  const taken = { ...solved, id: 'past-876-back', at: at(15), solved: false, submissions: 0 };
  assert.deepEqual([...replay([solved, taken]).progress.before], []);
});
