// The website keeps what happened as a list of events. The progress that the rules and the
// pages work on is replayed from that list, and two lists are brought together by their ids.
import { TIMER_LIMIT, emptyProgress, record } from '../practice.js';

const byTime = (a, b) => a.at - b.at || a.id.localeCompare(b.id);

export function merge(...lists) {
  const all = new Map();
  for (const list of lists) {
    for (const event of list) if (!all.has(event.id)) all.set(event.id, event);
  }
  return [...all.values()].sort(byTime);
}

export function replay(events) {
  const progress = emptyProgress();
  const history = new Map();
  const days = new Map();
  for (const e of [...events].sort(byTime)) {
    if (e.type === 'day') {
      if (!days.has(e.date)) days.set(e.date, []);
      days.get(e.date).push(e);
    } else if (e.type === 'makeup') {
      progress.makeups[e.missed] ??= { on: e.date, slots: e.slots.map((s) => ({ ...s })) };
    } else if (e.type === 'settings') {
      progress.settings.push({ from: e.date, perDay: e.perDay, restDays: [...e.restDays] });
    } else if (e.type === 'timer') {
      record(progress, e.number).timer = { seconds: e.seconds, since: e.since };
    } else if (e.type === 'hint') {
      const rec = record(progress, e.number);
      rec.hints = Math.max(rec.hints, e.n);
    } else if (e.type === 'tick') {
      const rec = record(progress, e.number);
      const { date, result, seconds, hints, tries, note } = e;
      rec.attempts.push({ id: e.id, date, result, seconds, hints, tries, note });
      rec.timer = { seconds: 0, since: null };
      rec.hints = 0;
    } else if (e.type === 'undo') {
      const rec = record(progress, e.number);
      const at = rec.attempts.findIndex((a) => a.id === e.ref);
      if (at < 0) continue;
      const [taken] = rec.attempts.splice(at, 1);
      rec.timer = { seconds: taken.seconds, since: null };
      rec.hints = taken.hints;
    } else if (e.type === 'lesson') {
      progress.lessons[e.day] ??= e.date;
    } else if (e.type === 'past') {
      history.set(e.number, e);
    }
  }
  // Later words win: "not solved before" takes a hand mark back.
  for (const h of history.values()) if (h.solved) progress.before.add(h.number);
  // A date has one set of problems: the one fixed first. A set that turned out to be
  // solved before, every problem of it, and was never ticked, makes way for the next.
  for (const [date, sets] of days) {
    const idle = (set) => set.slots.length && set.slots.every((s) => progress.before.has(s.number) &&
      !progress.problems[s.number]?.attempts.some((a) => a.date === date));
    const e = sets.find((set) => !idle(set));
    if (!e) continue;
    progress.days[date] = {
      planDay: e.planDay, slots: e.slots.map((s) => ({ ...s })), ...(e.skipped ? { skipped: [...e.skipped] } : {}),
    };
  }
  return { progress, history: [...history.values()] };
}

// The numbers that are named before a file is loaded.
export function summary(events) {
  const { progress, history } = replay(events);
  const solved = new Set(history.filter((h) => h.solved).map((h) => h.number));
  let ticks = 0;
  for (const [number, rec] of Object.entries(progress.problems)) {
    ticks += rec.attempts.length;
    if (rec.attempts.some((a) => a.result === 'solved')) solved.add(Number(number));
  }
  return { days: Object.keys(progress.days).length, ticks, solved: solved.size };
}

// What the browser holds has a version of its own. Every older shape gets a step that turns
// it into the next one, so that nothing ticked is ever lost by an update.
export const STORE_VERSION = 2;
const upgrades = {
  // The first release of the website, 1 January 2027: the bare list of events.
  1: (data) => ({ version: 2, events: data }),
};

export const pack = (events) => JSON.stringify({ version: STORE_VERSION, events });

export function unpack(saved) {
  let data = null;
  try {
    data = JSON.parse(saved);
  } catch {
    // Reported below.
  }
  let version = Array.isArray(data) ? 1 : data?.version;
  while (upgrades[version]) {
    data = upgrades[version](data);
    version = data.version;
  }
  // Never start over on top of it: that would lose the history.
  if (version > STORE_VERSION) throw new Error('This browser holds progress from a newer version. Reload the page.');
  if (version !== STORE_VERSION || !Array.isArray(data.events)) {
    throw new Error('The progress kept in this browser is damaged. It is left as it is.');
  }
  return data.events;
}

export const fileText = (events, now) =>
  JSON.stringify({ app: 'problem-wall', version: 2, saved: new Date(now).toISOString(), events }, null, 1);

const whole = (v, from, to) => Number.isInteger(v) && v >= from && v <= to;
const text = (v, longest) => typeof v === 'string' && v.length <= longest;
const date = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
const problem = (v) => whole(v, 1, 100_000);
const slot = (s) => problem(s?.number) && ['warm-up', 'topic', 'repeat', 'mix'].includes(s.role) &&
  (s.due === undefined || ['solved', 'gave-up', 'not-yet', 'comeback'].includes(s.due));
const slots = (v) => Array.isArray(v) && v.length <= 10 && v.every(slot);

const checks = {
  day: (e) => date(e.date) && whole(e.planDay, 1, 100_000) && slots(e.slots) &&
    (e.skipped === undefined || (Array.isArray(e.skipped) && e.skipped.length <= 10 && e.skipped.every(problem))),
  makeup: (e) => date(e.missed) && date(e.date) && slots(e.slots),
  settings: (e) => date(e.date) && whole(e.perDay, 1, 10) && Array.isArray(e.restDays) && e.restDays.length <= 6 &&
    e.restDays.every((d) => whole(d, 0, 6)),
  timer: (e) => problem(e.number) && whole(e.seconds, 0, TIMER_LIMIT) && (e.since === null || Number.isFinite(e.since)),
  hint: (e) => problem(e.number) && whole(e.n, 0, 3),
  tick: (e) => problem(e.number) && date(e.date) && ['solved', 'not-yet', 'gave-up'].includes(e.result) &&
    whole(e.seconds, 0, TIMER_LIMIT) && whole(e.hints, 0, 3) && whole(e.tries, 1, 999) && text(e.note, 300),
  undo: (e) => problem(e.number) && text(e.ref, 80),
  lesson: (e) => whole(e.day, 1, 100_000) && date(e.date),
  past: (e) => problem(e.number) && date(e.last) && typeof e.solved === 'boolean' && whole(e.submissions, 0, 100_000) &&
    text(e.title, 200) && ['Easy', 'Medium', 'Hard'].includes(e.level) && /^[a-z0-9-]{0,200}$/.test(e.slug) &&
    text(e.topic, 40) && Array.isArray(e.tags) && e.tags.length <= 30 && e.tags.every((t) => text(t, 60)),
};

// Reads a saved file. One wrong entry and nothing of it is taken.
export function readEvents(content) {
  let data;
  try {
    data = JSON.parse(content);
  } catch {
    throw new Error('This is not a Problem Wall file: it is not JSON.');
  }
  if (data?.app !== 'problem-wall' || data.version !== 2 || !Array.isArray(data.events)) {
    throw new Error('This is not a Problem Wall file.');
  }
  data.events.forEach((e, i) => {
    const sound = e && text(e.id, 80) && e.id && Number.isFinite(e.at) && Object.hasOwn(checks, e.type) && checks[e.type](e);
    if (!sound) throw new Error(`Entry ${i + 1} of the file is damaged, so nothing was loaded.`);
  });
  return data.events;
}
