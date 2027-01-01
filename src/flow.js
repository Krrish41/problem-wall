// Which problems a date gets, what a missed day costs and what the calendar marks.
// The plan is one long line of problems. A day takes its number from the front of it;
// what is left open comes first the next day, so nothing piles up and nothing is lost.
// No files, no network.
import { addDays, daysBetween, dueList } from './practice.js';

const DEFAULTS = { perDay: 5, restDays: [] };
// Days without a solved problem after which the first day back starts with a known one.
export const COMEBACK_AFTER = 3;

const weekday = (date) => new Date(date + 'T12:00:00Z').getUTCDay();

// The number of problems and the rest days that counted on that date.
export function settingsOn(progress, date) {
  let found = DEFAULTS;
  for (const s of progress.settings ?? []) if (s.from <= date) found = s;
  return found;
}

const isRest = (progress, date) => settingsOn(progress, date).restDays.includes(weekday(date));

export const planQueue = (plan) =>
  plan.days.flatMap((d) => d.slots.map(([number, role]) => ({ number, role, planDay: d.day })));

const attempts = (progress, number) => progress.problems[number]?.attempts ?? [];
// Off the list for good: solved, or given up and then coming back by the repetition rules.
const done = (progress, number, since = '') =>
  attempts(progress, number).some((a) => a.result !== 'not-yet' && a.date >= since);
const wasBefore = (progress, number) => Boolean(progress.before?.has(number));
const solvedOn = (progress, date) => new Set(Object.entries(progress.problems)
  .filter(([, rec]) => rec.attempts.some((a) => a.date === date && a.result === 'solved'))
  .map(([number]) => Number(number)));

// Every set that was given out, with the date it was given on.
const sets = (progress) => [
  ...Object.entries(progress.days).map(([date, d]) => ({ date, ...d })),
  ...Object.values(progress.makeups ?? {}).map((m) => ({ date: m.on, slots: m.slots })),
].sort((a, b) => a.date.localeCompare(b.date));

const givenOut = (progress) =>
  new Set(sets(progress).flatMap((s) => [...s.slots.map((slot) => slot.number), ...(s.skipped ?? [])]));

// A day of the plan of which nothing is left to do is skipped. A partly solved one keeps
// all its problems, so that its ring starts with those parts filled.
const unused = (progress, plan) => {
  const given = givenOut(progress);
  const queue = planQueue(plan).filter((q) => !given.has(q.number) && !done(progress, q.number));
  const open = new Set(queue.filter((q) => !wasBefore(progress, q.number)).map((q) => q.planDay));
  return queue.filter((q) => open.has(q.planDay));
};

// Given out before this date and still not done. Repetitions are not in it: they stay due
// by their own rules.
export function openSlots(progress, date) {
  const open = new Map();
  for (const set of sets(progress)) {
    if (set.date >= date) continue;
    for (const slot of set.slots) {
      if (slot.due && slot.due !== 'not-yet') continue;
      if (!open.has(slot.number)) open.set(slot.number, { number: slot.number, role: slot.role, since: set.date });
    }
  }
  return [...open.values()].filter((s) => !done(progress, s.number, s.since) && !wasBefore(progress, s.number));
}

// Whole days without a solved problem directly before this date, rest days not counted.
export function missedBefore(progress, date) {
  const first = Object.keys(progress.days).sort()[0];
  let count = 0;
  for (let d = addDays(date, -1); first && d >= first; d = addDays(d, -1)) {
    if (solvedOn(progress, d).size) break;
    if (!isRest(progress, d)) count += 1;
  }
  return count;
}

// The problems of a date are fixed the first time they are asked for. `known` are numbers
// solved at some time, the one to restart with first.
export function today(progress, plan, date, known = []) {
  if (progress.days[date]) return progress.days[date];
  const { perDay } = settingsOn(progress, date);

  const carried = openSlots(progress, date).slice(0, perDay).map(({ number, role }) => ({
    number, role, carried: true,
    ...(attempts(progress, number).at(-1)?.result === 'not-yet' ? { due: 'not-yet' } : {}),
  }));
  const fresh = unused(progress, plan);
  const slots = [...carried, ...fresh.slice(0, perDay - carried.length).map(({ number, role }) => ({ number, role }))];

  // Repetitions take the places that the plan keeps for older patterns, and the planned
  // problem drops out. So a day stays one day and the finish date holds.
  const skipped = [];
  const taken = new Set(slots.map((s) => s.number));
  const due = dueList(progress, date).filter((d) => d.overdue && !taken.has(d.number));
  // Two repetitions a day at most.
  let places = Math.min(2, Math.round(perDay * 0.4));
  const repetition = (d) => ({ number: d.number, role: 'repeat', due: d.after });
  for (const role of ['repeat', 'mix']) {
    for (let i = 0; i < slots.length && places && due.length; i++) {
      if (slots[i].carried || slots[i].due || slots[i].role !== role) continue;
      skipped.push(slots[i].number);
      slots[i] = repetition(due.shift());
      places -= 1;
    }
  }
  // When the plan runs out, repetitions fill the day.
  if (fresh.length < perDay - carried.length) {
    while (slots.length < perDay && places > 0 && due.length) {
      slots.push(repetition(due.shift()));
      places -= 1;
    }
  }

  if (missedBefore(progress, date) >= COMEBACK_AFTER) {
    const at = slots.findIndex((s) => known.includes(s.number));
    if (at >= 0) slots.unshift(...slots.splice(at, 1));
    else if (known.length) {
      if (slots.length >= perDay) slots.pop();
      slots.unshift({ number: known[0], role: 'repeat', due: 'comeback' });
    }
  }

  const planDayOf = new Map(planQueue(plan).map((q) => [q.number, q.planDay]));
  // The lesson belongs to the new problems; a day of only open ones keeps the old lesson.
  const lead = slots.find((s) => !s.carried && !s.due) ?? slots.find((s) => s.carried);
  const before = Object.keys(progress.days).filter((d) => d < date).sort().at(-1);
  const planDay = planDayOf.get(lead?.number) ?? progress.days[before]?.planDay ?? 1;

  progress.days[date] = skipped.length ? { planDay, slots, skipped } : { planDay, slots };
  return progress.days[date];
}

// The date `count` working days after `date`.
function later(progress, date, count) {
  let d = date;
  for (let left = count; left > 0;) {
    d = addDays(d, 1);
    if (!isRest(progress, d)) left -= 1;
  }
  return d;
}

// When the plan ends if every day from here on is done, and when it was to end.
export function finish(progress, plan, date) {
  const first = Object.keys(progress.days).sort()[0];
  if (!first) return null;
  const { perDay } = settingsOn(progress, date);
  const inToday = new Set((progress.days[date]?.slots ?? []).map((s) => s.number));
  const left = unused(progress, plan).length + openSlots(progress, date).filter((s) => !inToday.has(s.number)).length;
  if (!left && !inToday.size) return null;
  const end = later(progress, date, Math.ceil(left / perDay));
  const planned = later(progress, first, Math.ceil(planQueue(plan).length / settingsOn(progress, first).perDay) - 1);
  return { end, planned, daysLater: daysBetween(planned, end) };
}

// What the calendar shows for a date, seen from `now`.
export function dayMark(progress, date, now) {
  if (date > now) return { state: isRest(progress, date) ? 'rest' : 'future', solved: 0, total: 0, madeUp: false };
  const first = Object.keys(progress.days).sort()[0];
  const solved = solvedOn(progress, date);
  const slots = progress.days[date]?.slots ?? [];
  const makeup = progress.makeups?.[date];
  const madeUp = Boolean(makeup) && makeup.slots.every((s) =>
    attempts(progress, s.number).some((a) => a.result === 'solved' && a.date >= makeup.on));
  let state = 'missed';
  const filled = (s) => solved.has(s.number) || wasBefore(progress, s.number);
  if (slots.length && slots.every(filled)) state = 'full';
  else if (solved.size) state = 'half';
  else if (!first || date < first) state = 'none';
  else if (isRest(progress, date)) state = 'rest';
  else if (date === now) state = 'open';
  return { state, solved: solved.size, total: slots.length, madeUp };
}

const counts = (mark) => mark.state === 'full' || mark.state === 'half' || mark.madeUp;

// Days in a row with at least one solved problem. A rest day doesn't break it, a day that
// was made up closes the gap, and today still has until 4 in the morning.
export function streak(progress, now) {
  const first = Object.keys(progress.days).sort()[0];
  let count = 0;
  for (let d = now; first && d >= first; d = addDays(d, -1)) {
    const mark = dayMark(progress, d, now);
    if (counts(mark)) count += 1;
    else if (mark.state !== 'rest' && d !== now) break;
  }
  return count;
}

// An extra set for a missed date: the next problems of the plan.
export function makeUp(progress, plan, missed, now) {
  progress.makeups ??= {};
  if (progress.makeups[missed]) return progress.makeups[missed];
  if (missed >= now || dayMark(progress, missed, now).state !== 'missed') throw new Error('Only a missed day can be made up.');
  const { perDay } = settingsOn(progress, now);
  const slots = unused(progress, plan).slice(0, perDay).map(({ number, role }) => ({ number, role }));
  if (!slots.length) throw new Error('The plan has no further problems to make a day up with.');
  progress.makeups[missed] = { on: now, slots };
  return progress.makeups[missed];
}
