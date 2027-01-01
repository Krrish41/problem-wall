import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDays, dueDate, dueList, emptyProgress, record, seconds, solutionOpen,
  startTimer, tick, timerRuns, undoTick, GIVE_UP_AFTER, TIMER_LIMIT,
} from '../src/practice.js';
import { today } from '../src/flow.js';

const plan = {
  days: [
    { day: 1, slots: [[1, 'warm-up'], [2, 'topic'], [3, 'topic'], [4, 'mix'], [5, 'mix']] },
    { day: 2, slots: [[6, 'warm-up'], [7, 'topic'], [8, 'topic'], [9, 'repeat'], [10, 'mix']] },
    { day: 3, slots: [[11, 'warm-up'], [12, 'topic'], [13, 'topic'], [14, 'repeat'], [15, 'mix']] },
  ],
};
const solve = (p, number, date, now = 0) => tick(p, number, { result: 'solved', tries: 1 }, date, now);

test('given up comes back in two days, not yet the next day', () => {
  const p = emptyProgress();
  record(p, 2).timer.seconds = GIVE_UP_AFTER;
  tick(p, 2, { result: 'gave-up' }, '2027-01-01', 0);
  tick(p, 3, { result: 'not-yet' }, '2027-01-01', 0);
  assert.equal(dueDate(p.problems[2]), '2027-01-03');
  assert.equal(dueDate(p.problems[3]), '2027-01-02');
});

test('a problem solved alone does not come back', () => {
  const p = emptyProgress();
  solve(p, 2, '2027-01-01');
  assert.equal(dueDate(p.problems[2]), null);
});

test('one that needed a hint is repeated after 3, 7 and 21 days, then it is done', () => {
  const p = emptyProgress();
  let date = '2027-01-01';
  record(p, 2).hints = 1;
  for (const gap of [3, 7, 21]) {
    solve(p, 2, date);
    assert.equal(dueDate(p.problems[2]), addDays(date, gap));
    date = dueDate(p.problems[2]);
  }
  solve(p, 2, date);
  assert.equal(dueDate(p.problems[2]), null);
  assert.deepEqual(dueList(p, date), []);
});

test('giving up needs 20 minutes on the timer', () => {
  const p = emptyProgress();
  startTimer(p, 2, 1000);
  const almost = 1000 + (GIVE_UP_AFTER - 1) * 1000;
  assert.throws(() => tick(p, 2, { result: 'gave-up' }, '2027-01-01', almost), /20 minutes/);
  tick(p, 2, { result: 'gave-up' }, '2027-01-01', almost + 1000);
  assert.equal(p.problems[2].attempts[0].seconds, GIVE_UP_AFTER);
});

test('the solution opens after solved or given up, and shuts again on a repetition day', () => {
  const p = emptyProgress();
  today(p, plan, '2027-01-01');
  assert.equal(solutionOpen(p, 1, '2027-01-01'), false);
  record(p, 1).hints = 1;
  tick(p, 1, { result: 'not-yet' }, '2027-01-01', 0);
  assert.equal(solutionOpen(p, 1, '2027-01-01'), false);
  [1, 2, 3, 4, 5].forEach((n) => solve(p, n, '2027-01-01'));
  assert.equal(solutionOpen(p, 1, '2027-01-01'), true);
  today(p, plan, '2027-01-04');
  assert.equal(solutionOpen(p, 1, '2027-01-04'), false);
  assert.equal(solutionOpen(p, 1, '2027-01-03'), true);
});

test('only one timer runs, and it stops counting after three hours', () => {
  const p = emptyProgress();
  startTimer(p, 1, 1000);
  startTimer(p, 2, 61_000);
  assert.equal(p.problems[1].timer.since, null);
  assert.equal(seconds(p.problems[1], 999_000), 60);
  assert.equal(timerRuns(p, 62_000), true);
  assert.equal(seconds(p.problems[2], 1e9), TIMER_LIMIT);
  assert.equal(timerRuns(p, 1e9), false);
});

test('a tick keeps time, hints and note, and can be taken back the same day', () => {
  const p = emptyProgress();
  startTimer(p, 1, 0);
  record(p, 1).hints = 2;
  tick(p, 1, { result: 'solved', tries: '4', note: ' off by one ' }, '2027-01-01', 90_000);
  assert.deepEqual(p.problems[1].attempts[0], { date: '2027-01-01', result: 'solved', seconds: 90, hints: 2, tries: 4, note: 'off by one' });
  assert.throws(() => undoTick(p, 1, '2027-01-02'));
  undoTick(p, 1, '2027-01-01');
  assert.equal(p.problems[1].attempts.length, 0);
  assert.equal(p.problems[1].timer.seconds, 90);
  assert.equal(p.problems[1].hints, 2);
});
