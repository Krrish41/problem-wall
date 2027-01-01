// Missed days, rest days, the number per day, repetitions, making up and the finish date.
import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, emptyProgress, localDate, record, tick } from '../src/practice.js';
import { dayMark, finish, makeUp, missedBefore, openSlots, streak, today } from '../src/flow.js';

// Six days of five problems: 101 to 105 on day 1, 201 to 205 on day 2, and so on.
const plan = {
  days: [1, 2, 3, 4, 5, 6].map((day) => ({
    day,
    slots: ['warm-up', 'topic', 'topic', 'repeat', 'mix'].map((role, i) => [day * 100 + i + 1, role]),
  })),
};
const numbers = (set) => set.slots.map((s) => s.number);
const solve = (p, number, date) => tick(p, number, { result: 'solved', tries: 1 }, date, 0);
const solveAll = (p, date) => numbers(p.days[date]).forEach((n) => solve(p, n, date));
// Solved with a hint: such a problem comes back.
const solveAllHelped = (p, date) => numbers(p.days[date]).forEach((n) => {
  record(p, n).hints = 1;
  solve(p, n, date);
});
const start = '2027-01-01';
const day = (n) => addDays(start, n);

test('the set of a date stays the same all day', () => {
  const p = emptyProgress();
  const first = numbers(today(p, plan, start));
  solve(p, 101, start);
  assert.deepEqual(numbers(today(p, plan, start)), first);
});

test('three of five solved: the two open ones come first, then three new ones', () => {
  const p = emptyProgress();
  today(p, plan, start);
  [101, 102, 103].forEach((n) => solve(p, n, start));
  const next = today(p, plan, day(1));
  assert.deepEqual(numbers(next), [104, 105, 201, 202, 203]);
  assert.equal(next.planDay, 2);
});

test('a whole day missed: the same five and the same lesson, and never more than five', () => {
  const p = emptyProgress();
  today(p, plan, start);
  for (const n of [1, 2, 3]) {
    const again = today(p, plan, day(n));
    assert.deepEqual(numbers(again).slice().sort(), [101, 102, 103, 104, 105]);
    assert.equal(again.planDay, 1);
  }
  assert.equal(missedBefore(p, day(3)), 3);
});

test('each missed day moves the finish back by one day', () => {
  const p = emptyProgress();
  today(p, plan, start);
  assert.deepEqual(finish(p, plan, start), { end: day(5), planned: day(5), daysLater: 0 });
  solveAll(p, start);
  today(p, plan, day(3));
  assert.deepEqual(finish(p, plan, day(3)), { end: day(7), planned: day(5), daysLater: 2 });
});

test('doing every day ends the plan on time, although repetitions take places', () => {
  const p = emptyProgress();
  for (let n = 0; n < 6; n++) {
    const set = today(p, plan, day(n));
    assert.equal(set.slots.length, 5, `day ${n + 1}`);
    assert.ok(set.slots.filter((s) => s.due).length <= 2);
    assert.equal(set.planDay, n + 1);
    solveAllHelped(p, day(n));
  }
  assert.equal(finish(p, plan, day(5)).daysLater, 0);
  assert.ok(today(p, plan, day(3)).slots.some((s) => s.due === 'solved'), 'day 1 comes back on day 4');
});

test('a repetition takes a review place, and the planned problem drops out for good', () => {
  const p = emptyProgress();
  today(p, plan, start);
  solveAllHelped(p, start);
  today(p, plan, day(1));
  solveAllHelped(p, day(1));
  today(p, plan, day(2));
  solveAllHelped(p, day(2));
  const fourth = today(p, plan, day(3));
  assert.deepEqual(numbers(fourth), [401, 402, 403, 101, 102]);
  assert.deepEqual(fourth.skipped, [404, 405]);
  assert.deepEqual(openSlots(p, day(4)).map((s) => s.number), [401, 402, 403]);
});

test('after three missed days the first one back is one solved before', () => {
  const p = emptyProgress();
  today(p, plan, start);
  const back = today(p, plan, day(4), [900]);
  assert.deepEqual(numbers(back), [900, 101, 102, 103, 104]);
  assert.equal(back.slots[0].due, 'comeback');
  const early = emptyProgress();
  today(early, plan, start);
  assert.equal(numbers(today(early, plan, day(2), [900]))[0], 101, 'two missed days are not enough');
});

test('rest days are not missed days and move the finish', () => {
  const p = emptyProgress();
  // 1 January 2027 is a Friday: rest on Saturday and Sunday.
  p.settings = [{ from: start, perDay: 5, restDays: [6, 0] }];
  today(p, plan, start);
  solveAll(p, start);
  assert.equal(dayMark(p, day(1), day(3)).state, 'rest');
  assert.equal(missedBefore(p, day(3)), 0);
  assert.equal(finish(p, plan, start).end, '2027-01-08');
  today(p, plan, day(3));
  solveAll(p, day(3));
  assert.equal(streak(p, day(3)), 2, 'the weekend does not break it');
});

test('a changed number counts from that date on', () => {
  const p = emptyProgress();
  today(p, plan, start);
  solveAll(p, start);
  p.settings = [{ from: day(1), perDay: 2, restDays: [] }];
  assert.deepEqual(numbers(today(p, plan, day(1))), [201, 202]);
  assert.equal(dayMark(p, start, day(1)).state, 'full');
});

test('the marks: full, half, missed, open today, future', () => {
  const p = emptyProgress();
  today(p, plan, start);
  solveAll(p, start);
  today(p, plan, day(1));
  solve(p, 201, day(1));
  assert.equal(dayMark(p, start, day(3)).state, 'full');
  assert.equal(dayMark(p, day(1), day(3)).state, 'half');
  assert.equal(dayMark(p, day(2), day(3)).state, 'missed');
  assert.equal(dayMark(p, day(3), day(3)).state, 'open');
  assert.equal(dayMark(p, day(4), day(3)).state, 'future');
  assert.equal(dayMark(p, '2026-12-31', day(3)).state, 'none');
});

test('a missed day that is made up keeps its cross, gets a tick, and closes the streak', () => {
  const p = emptyProgress();
  today(p, plan, start);
  solveAll(p, start);
  today(p, plan, day(2));
  solveAll(p, day(2));
  assert.equal(streak(p, day(2)), 1);
  assert.equal(finish(p, plan, day(2)).daysLater, 1);
  assert.throws(() => makeUp(p, plan, start, day(2)), /missed day/);
  const extra = makeUp(p, plan, day(1), day(2));
  assert.deepEqual(numbers(extra), [301, 302, 303, 304, 305]);
  extra.slots.forEach((s) => solve(p, s.number, day(2)));
  const mark = dayMark(p, day(1), day(2));
  assert.equal(mark.state, 'missed');
  assert.equal(mark.madeUp, true);
  assert.equal(streak(p, day(2)), 3);
  assert.equal(finish(p, plan, day(2)).daysLater, 0);
});

test('a day lasts until 4 in the morning, also over the change of the year', () => {
  assert.equal(localDate(new Date(2027, 0, 1, 3, 59).getTime()), '2026-12-31');
  assert.equal(localDate(new Date(2027, 0, 1, 4, 0).getTime()), '2027-01-01');
  const p = emptyProgress();
  today(p, plan, '2026-12-31');
  solveAll(p, '2026-12-31');
  assert.equal(today(p, plan, '2027-01-01').planDay, 2);
  assert.equal(finish(p, plan, '2027-01-01').daysLater, 0);
});

test('what was solved alone never comes back', () => {
  const p = emptyProgress();
  for (let n = 0; n < 6; n++) {
    assert.ok(today(p, plan, day(n)).slots.every((s) => !s.due), `day ${n + 1}`);
    solveAll(p, day(n));
  }
});

test('solved before: a whole day of it is skipped, a part of a day keeps its five', () => {
  const p = emptyProgress();
  p.before = new Set([101, 102, 103, 104, 105, 202]);
  const first = today(p, plan, start);
  assert.equal(first.planDay, 2);
  assert.deepEqual(numbers(first), [201, 202, 203, 204, 205]);
  [201, 203, 204, 205].forEach((n) => solve(p, n, start));
  assert.equal(dayMark(p, start, day(1)).state, 'full', 'the one solved before counts');
  assert.deepEqual(openSlots(p, day(1)), []);
  assert.deepEqual(numbers(today(p, plan, day(1))), [301, 302, 303, 304, 305]);
});

test('with all of the plan solved there is nothing to give out and no finish date', () => {
  const p = emptyProgress();
  p.before = new Set(plan.days.flatMap((d) => d.slots.map(([n]) => n)));
  assert.deepEqual(today(p, plan, start).slots, []);
  assert.equal(finish(p, plan, start), null);
});
