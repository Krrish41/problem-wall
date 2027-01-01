// The rules of the practice: which five problems a date gets, when one comes back,
// when the explained solution opens and how the timer counts. No files, no network.

export const GIVE_UP_AFTER = 20 * 60;
export const TIMER_LIMIT = 3 * 60 * 60;
export const REVIEW_AFTER = [3, 7, 21];

// A day ends at 4 in the morning, so that a late evening still counts for the same day.
export function localDate(now) {
  const d = new Date(now - 4 * 60 * 60 * 1000);
  const two = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

// `before` holds the numbers solved before starting here.
export const emptyProgress = () => ({ version: 1, days: {}, problems: {}, lessons: {}, makeups: {}, settings: [], before: new Set() });

export function addDays(date, count) {
  const d = new Date(date + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + count);
  return d.toISOString().slice(0, 10);
}

export const daysBetween = (from, to) =>
  Math.round((Date.parse(to + 'T12:00:00Z') - Date.parse(from + 'T12:00:00Z')) / 86400000);

export function record(progress, number) {
  progress.problems[number] ??= { attempts: [], hints: 0, timer: { seconds: 0, since: null } };
  return progress.problems[number];
}

export function seconds(rec, now) {
  const { seconds: saved, since } = rec.timer;
  const running = since !== null ? Math.max(0, Math.round((now - since) / 1000)) : 0;
  return Math.min(TIMER_LIMIT, saved + running);
}

export function stopTimer(rec, now) {
  rec.timer = { seconds: seconds(rec, now), since: null };
}

// Only one problem is worked on at a time: starting a timer pauses every other one.
export function startTimer(progress, number, now) {
  for (const [other, rec] of Object.entries(progress.problems)) {
    if (Number(other) !== number && rec.timer.since !== null) stopTimer(rec, now);
  }
  const rec = record(progress, number);
  rec.timer.since ??= now;
}

export const timerRuns = (progress, now) =>
  Object.values(progress.problems).some((r) => r.timer.since !== null && seconds(r, now) < TIMER_LIMIT);

// When a problem is due again: two days after giving up and the next day after "not yet".
// A solved one comes back after 3, 7 and 21 days only if it ever needed a hint or the
// solution; solved alone, it is done.
export function dueDate(rec) {
  const last = rec.attempts.at(-1);
  if (!last) return null;
  if (last.result === 'gave-up') return addDays(last.date, 2);
  if (last.result === 'not-yet') return addDays(last.date, 1);
  if (!rec.attempts.some((a) => a.result === 'gave-up' || a.hints > 0)) return null;
  const solves = [];
  for (const a of rec.attempts) {
    if (a.result !== 'solved') solves.length = 0;
    else if (!solves.length || solves.at(-1) !== a.date) solves.push(a.date);
  }
  if (solves.length > REVIEW_AFTER.length) return null;
  return addDays(solves.at(-1), REVIEW_AFTER[solves.length - 1]);
}

export function dueList(progress, date) {
  return Object.entries(progress.problems)
    .map(([number, rec]) => ({ number: Number(number), due: dueDate(rec), last: rec.attempts.at(-1) }))
    .filter((d) => d.due)
    .sort((a, b) => a.due.localeCompare(b.due) || a.number - b.number)
    .map((d) => ({ number: d.number, due: d.due, after: d.last.result, overdue: d.due <= date }));
}

const inToday = (progress, number, date) =>
  progress.days[date]?.slots.some((s) => s.number === number) ?? false;

// The explained solution stays shut until the problem is ticked or given up.
// A problem that is back in today's five is shut again until it is ticked today.
export function solutionOpen(progress, number, date) {
  const attempts = progress.problems[number]?.attempts ?? [];
  const counted = attempts.filter((a) => a.result !== 'not-yet');
  if (inToday(progress, number, date)) return counted.some((a) => a.date === date);
  return counted.length > 0;
}

export function tick(progress, number, { result, tries, note }, date, now) {
  if (!['solved', 'not-yet', 'gave-up'].includes(result)) throw new Error('Unknown result.');
  const rec = record(progress, number);
  const spent = seconds(rec, now);
  // A "not yet" earlier today counts towards the 20 minutes.
  const before = rec.attempts.filter((a) => a.date === date).reduce((sum, a) => sum + a.seconds, 0);
  if (result === 'gave-up' && before + spent < GIVE_UP_AFTER) {
    throw new Error('Giving up opens after 20 minutes on the timer.');
  }
  rec.attempts.push({
    date,
    result,
    seconds: spent,
    hints: rec.hints,
    tries: Math.min(999, Math.max(1, Math.round(Number(tries) || 1))),
    note: String(note ?? '').trim().slice(0, 300),
  });
  rec.timer = { seconds: 0, since: null };
  rec.hints = 0;
}

export function undoTick(progress, number, date) {
  const rec = progress.problems[number];
  const last = rec?.attempts.at(-1);
  if (!last || last.date !== date) throw new Error('Only a tick of today can be taken back.');
  rec.attempts.pop();
  rec.timer = { seconds: last.seconds, since: null };
  rec.hints = last.hints;
}
