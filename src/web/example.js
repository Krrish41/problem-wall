// A made-up month for somebody who looks around before starting. Nothing here is anyone's,
// and nothing is stored.
import { addDays, emptyProgress, record, tick } from '../practice.js';
import { makeUp, today } from '../flow.js';

export const EXAMPLE_TODAY = '2027-03-25';

// Days of that March by what happens on them. Sundays are free.
const MISSED = [8, 16, 17];
const HALF = [4, 12, 23];
const MADE_UP = { on: 10, day: 8 };

export function exampleProgress(plan) {
  const progress = emptyProgress();
  progress.settings.push({ from: '2027-03-01', perDay: 5, restDays: [0] });
  const march = (day) => `2027-03-${String(day).padStart(2, '0')}`;
  const solve = (slots, date) => slots.forEach(({ number }, i) => {
    // Made-up minutes and tries, different from problem to problem.
    record(progress, number).timer = { seconds: (8 + (number % 23)) * 60, since: null };
    tick(progress, number, { result: 'solved', tries: 1 + (number % 3 === 0 ? 1 : 0), note: '' }, date, 0);
  });

  for (let date = march(1); date < EXAMPLE_TODAY; date = addDays(date, 1)) {
    const day = Number(date.slice(8));
    if (MISSED.includes(day) || new Date(date + 'T12:00:00Z').getUTCDay() === 0) continue;
    const { slots } = today(progress, plan, date);
    solve(slots.slice(0, HALF.includes(day) ? 2 : slots.length), date);
    if (day === MADE_UP.on) solve(makeUp(progress, plan, march(MADE_UP.day), date).slots, date);
  }
  today(progress, plan, EXAMPLE_TODAY);
  return progress;
}
