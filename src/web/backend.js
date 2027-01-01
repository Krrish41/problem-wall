// Answers what the pages ask. Nothing is sent anywhere: the events lie in this browser's
// storage.
import { localDate, record, startTimer, stopTimer, tick, undoTick } from '../practice.js';
import { makeUp, settingsOn, today } from '../flow.js';
import { makeViews } from '../views.js';
import { parsePaste } from './paste.js';
import { fileText, merge, pack, readEvents, replay, summary, unpack } from './events.js';
import { EXAMPLE_TODAY, exampleProgress } from './example.js';

const KEY = 'problem-wall:events';
const fetched = new Map();

function get(path) {
  if (!fetched.has(path)) {
    const answer = fetch(new URL(`../../content/${path}`, import.meta.url)).then((res) => {
      if (!res.ok) throw new Error('A part of the page is missing. Reload it.');
      return res.json();
    }, () => {
      throw new Error('No connection to the website. Your ticks are saved in this browser.');
    });
    answer.catch(() => fetched.delete(path));
    fetched.set(path, answer);
  }
  return fetched.get(path);
}

function load() {
  const saved = localStorage.getItem(KEY);
  return saved ? unpack(saved) : [];
}

function store(events) {
  try {
    localStorage.setItem(KEY, pack(events));
  } catch {
    throw new Error('The browser did not let the page save. Is storage blocked or full?');
  }
  // Asked with every save, so with the first tick. Whether it is granted is the browser's choice.
  navigator.storage?.persist?.();
}

const add = (...fresh) => store(merge(load(), fresh));
const event = (type, fields) => ({ id: crypto.randomUUID(), type, at: Date.now(), ...fields });
const timerEvent = (progress, number) => event('timer', { number, ...progress.problems[number].timer });

// Problems that are only known from a loaded history bring their own title and level.
function catalogFor(base, progress, history) {
  const catalog = { ...base.catalog };
  for (const h of history) catalog[h.number] ??= h;
  const named = [
    ...Object.keys(progress.problems),
    ...Object.values(progress.days).flatMap((d) => d.slots.map((s) => s.number)),
  ];
  for (const number of named) {
    catalog[number] ??= { title: `Problem ${number}`, level: 'Medium', slug: '', tags: [], topic: 'arrays-hashing' };
  }
  return catalog;
}

export async function api(path, body) {
  const base = await get('base.json');
  const [, kind, id, action] = path
    .match(/^(state|log|graphs|problems|lesson|problem|calendar|day|makeup|settings)(?:\/([\d-]+))?(?:\/(timer|hint|tick|undo|before))?$/) ?? [];
  const number = Number(id);

  // Everything that has to be fetched comes first, so that reading and writing the
  // events below happens in one go.
  const lessonFile = kind === 'lesson' && base.lessons[number] ? await get(`lesson/${number}.json`) : null;
  const file = kind === 'problem' && base.problems.includes(number) ? await get(`problem/${number}.json`) : null;

  const now = Date.now();
  const date = localDate(now);
  const { progress, history } = replay(load());
  const views = makeViews({
    plan: base.plan,
    catalog: catalogFor(base, progress, history),
    history,
    content: {
      lesson: (day) => base.lessons[day] ?? null,
      problem: () => file?.notes ?? null,
      java: () => file?.java ?? null,
      problemPicture: () => file?.picture ?? null,
    },
  });

  if (kind === 'state') {
    const fresh = !progress.days[date];
    const state = views.state(progress, date, now);
    if (fresh) add(event('day', { date, ...progress.days[date] }));
    return state;
  }
  if (kind === 'log') return views.log(progress, date);
  if (kind === 'graphs') return views.graphs(progress, date);
  if (kind === 'problems') return views.problems(progress, date);

  if (kind === 'settings') {
    if (body === undefined) return settingsOn(progress, date);
    add(event('settings', { date, perDay: body.perDay, restDays: body.restDays }));
    return {};
  }
  if (kind === 'calendar' || kind === 'day' || kind === 'makeup') {
    // Today's set is fixed first, so that the plan's days ahead are counted from it.
    if (!progress.days[date]) {
      today(progress, base.plan, date);
      add(event('day', { date, ...progress.days[date] }));
    }
    if (kind === 'calendar') return views.calendar(progress, date, Number(id ?? date.slice(0, 4)));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(id)) throw new Error('No such day.');
    if (kind === 'makeup') {
      const set = makeUp(progress, base.plan, id, date);
      add(event('makeup', { missed: id, date: set.on, slots: set.slots }));
    }
    return views.oneDay(progress, id, date);
  }

  if (kind === 'lesson') {
    if (!lessonFile) throw new Error('This lesson is not written yet.');
    if (body === undefined) {
      const frames = lessonFile.picture
        ? (await import(`../../content/pictures/${lessonFile.picture}`)).default()
        : (await import('../frames.js')).framesFor(lessonFile.animation);
      return { ...lessonFile, frames, read: progress.lessons[number] ?? null };
    }
    add(event('lesson', { day: number, date }));
    return { read: date };
  }

  if (kind !== 'problem' || !views.problem(progress, number, date, now)) throw new Error('There is no such problem here.');
  // The open solution brings the steps of its picture with it.
  const answer = async () => {
    const view = views.problem(progress, number, date, now);
    const name = view.solution?.picture;
    if (name) view.solution.frames = (await import(`../../content/pictures/${name}`)).default();
    return view;
  };
  if (body === undefined && !action) return answer();
  if (action === 'before') {
    // Marked by hand as solved before, or the mark taken back.
    const known = base.catalog[number] ?? history.find((h) => h.number === number);
    const old = history.find((h) => h.number === number);
    add(event('past', pastFields(number, {
      title: known.title, level: known.level, solved: body.solved, submissions: old?.submissions ?? 0, last: old?.last ?? date,
    }, known)));
    const after = replay(load());
    return makeViews({
      plan: base.plan, catalog: catalogFor(base, after.progress, after.history), history: after.history,
      content: { lesson: () => null, problem: () => file?.notes ?? null, java: () => file?.java ?? null, problemPicture: () => file?.picture ?? null },
    }).problem(after.progress, number, date, now);
  }
  if (action === 'timer') {
    const before = JSON.stringify(Object.entries(progress.problems).map(([n, r]) => [n, r.timer]));
    if (body.action === 'start') startTimer(progress, number, now);
    else stopTimer(record(progress, number), now);
    const was = new Map(JSON.parse(before));
    const changed = Object.keys(progress.problems).filter((n) => JSON.stringify(was.get(n)) !== JSON.stringify(progress.problems[n].timer));
    add(...changed.map((n) => timerEvent(progress, Number(n))));
  } else if (action === 'hint') {
    const n = Math.min(file?.notes.hints.length ?? 0, record(progress, number).hints + 1);
    progress.problems[number].hints = n;
    add(event('hint', { number, n }));
  } else if (action === 'tick') {
    tick(progress, number, body, date, now);
    add(event('tick', { number, ...progress.problems[number].attempts.at(-1) }));
  } else if (action === 'undo') {
    const ref = progress.problems[number]?.attempts.at(-1)?.id;
    undoTick(progress, number, date);
    add(event('undo', { number, ref }));
  }
  const solvedNow = (n) => progress.problems[n]?.attempts.some((a) => a.date === date && a.result === 'solved');
  const slots = progress.days[date]?.slots ?? [];
  const dayDone = action === 'tick' && slots.some((s) => s.number === number) && slots.every((s) => solvedNow(s.number));
  return { ...await answer(), dayDone };
}

const pastFields = (number, row, known) => ({
  number, title: row.title, level: row.level, solved: row.solved, submissions: row.submissions, last: row.last,
  slug: known?.slug ?? '', topic: known?.topic ?? 'arrays-hashing', tags: known?.tags ?? [],
});

// The made-up month of "Look at an example". Nothing of it is stored.
export const example = {
  start: `#/example/${EXAMPLE_TODAY.slice(0, 7)}`,
  today: EXAMPLE_TODAY,
  async api(path) {
    const base = await get('base.json');
    const progress = exampleProgress(base.plan);
    const views = makeViews({ plan: base.plan, catalog: catalogFor(base, progress, []), history: [], content: {} });
    const [, kind, id] = path.match(/^(calendar|day)(?:\/([\d-]+))?$/) ?? [];
    if (kind === 'day') return { ...views.oneDay(progress, id, EXAMPLE_TODAY), canMakeUp: false };
    if (kind !== 'calendar') throw new Error('The example can only be looked at.');
    return views.calendar(progress, EXAMPLE_TODAY, Number(id ?? EXAMPLE_TODAY.slice(0, 4)));
  },
};

// The levels of the first day's five, for the ring on the first visit. Nothing is saved.
export async function firstDay() {
  const base = await get('base.json');
  return base.plan.days[0].slots.map(([number]) => base.catalog[number].level);
}

// What a pasted table holds, said in numbers before anything is saved.
export async function bring(text) {
  const base = await get('base.json');
  const rows = parsePaste(text);
  const planned = new Set(base.plan.days.flatMap((d) => d.slots.map(([n]) => n)));
  const solved = rows.filter((r) => r.solved);
  return {
    rows: rows.length,
    solved: solved.length,
    planned: solved.filter((r) => planned.has(r.number)).length,
    apply() {
      // Only what says something new: a problem not known yet, or now solved.
      const known = new Map(replay(load()).history.map((h) => [h.number, h.solved]));
      add(...rows.filter((r) => !known.has(r.number) || (r.solved && !known.get(r.number)))
        .map((r) => event('past', pastFields(r.number, r, base.catalog[r.number]))));
    },
  };
}

export const files = {
  // Nothing ticked, opened or set yet: somebody who is here for the first time.
  empty() {
    try {
      return !load().length;
    } catch {
      return false;
    }
  },
  save: () => ({ name: `problem-wall-${localDate(Date.now())}.json`, text: fileText(load(), Date.now()) }),
  // Says in numbers what will be there, before anything is changed.
  preview(content) {
    const incoming = readEvents(content);
    const now = load();
    const after = merge(now, incoming);
    return {
      fresh: after.length - now.length,
      before: summary(now),
      after: summary(after),
      apply: () => store(merge(load(), incoming)),
    };
  },
};
