// Today: the day's ring, and beside it six steps: the lesson and five problems.
import { api, clock, from, h, ticking, trouble } from './ui.js';
import { ring } from './ring.js';

const timerAction = async (problem) => {
  try {
    await api(`problem/${problem.number}/timer`, { action: 'start' });
  } catch (error) {
    trouble(error.message);
  }
};

const date = (words) => words.replace(/ \d{4}$/, '');

// One thing to do per row. Only the next step has the filled button.
function action(problem, next) {
  const open = () => { location.hash = `#/problem/${problem.number}`; };
  const kind = next ? 'button primary' : 'button';
  if (problem.result === 'solved') {
    return h('span', { class: 'outcome' }, problem.seconds < 60 ? 'Solved' : `Solved in ${Math.round(problem.seconds / 60)} min`);
  }
  if (problem.result === 'gave-up') return h('span', { class: 'outcome' }, 'Back in two days');
  if (!problem.result && (problem.running || problem.seconds)) {
    return h('button', {
      type: 'button', class: next ? 'primary' : null,
      onclick: async () => { await timerAction(problem); open(); },
    }, 'Continue ', ticking(h('span', { class: 'time' }), problem.seconds, problem.running));
  }
  if (problem.before) return h('a', { class: 'button', href: `#/problem/${problem.number}` }, 'Practise');
  // A real link, so that the browser opens LeetCode in a new tab without asking.
  return h('a', {
    class: kind, href: problem.url, target: '_blank', rel: 'noreferrer',
    onclick: async () => { await timerAction(problem); open(); },
  }, 'Start');
}

const mark = (done, level) => h('i', { class: `mark ${level}` + (done ? ' full' : ''), 'aria-hidden': 'true' },
  done ? h('svg', { viewBox: '0 0 24 24' }, h('path', { d: 'M5 12.5l4.5 4.5L19 7.5' })) : null);

// Level over minutes, in one narrow column.
const meta = (level, minutes) => h('span', { class: 'meta' },
  level ? h('span', { class: `level ${level.toLowerCase()}` }, level) : h('span', { class: 'level' }, 'Lesson'),
  h('span', {}, `${minutes} min`));

// Nothing left to give out: every problem of the plan is solved.
function finished(state) {
  const closed = ring(['Easy', 'Easy', 'Medium', 'Medium', 'Hard'].map((level) => ({ level, solved: true })),
    { title: 'A closed ring' });
  const page = h('div', { class: 'welcome' },
    h('figure', {}, closed.node),
    h('div', {},
      h('h1', {}, 'The plan is done.'),
      h('p', { class: 'said' }, `${state.solved} of its ${state.total} problems are solved. Problems you needed help with still come back on their day.`),
      h('div', { class: 'go' },
        h('a', { class: 'button primary', href: '#/problems' }, 'See the problems'),
        h('a', { class: 'button', href: '#/progress' }, 'See your progress'))));
  page.dispose = () => closed.dispose();
  return page;
}

export async function todayPage() {
  const state = await api('state');
  if (!state.problems.length) return finished(state);
  const lesson = state.lesson;
  const lessonDue = lesson && !lesson.read;
  const filled = (p) => p.result === 'solved' || Boolean(p.before);
  const nextProblem = lessonDue ? -1 : state.problems.findIndex((p) => !p.result && !p.before);
  const solved = state.problems.filter(filled).length;
  const rows = [];

  const dayRing = ring(state.problems.map((p) => ({ level: p.level, solved: filled(p) })), {
    title: `${solved} of ${state.problems.length} solved today`,
    // The part that was just ticked fills while one looks at it.
    fresh: state.problems.findIndex((p) => p.number === from.fresh && p.result === 'solved'),
    onPick: (i) => { location.hash = `#/problem/${state.problems[i].number}`; },
    onPoint: (i) => rows.forEach((row, k) => row.classList.toggle('pointed', k === i)),
  });
  from.fresh = null;

  const step = (p, i, next) => h('li', {
    class: 'step' + (next ? ' next' : ''),
    ...(i < 0 ? {} : {
      onmouseenter: () => dayRing.point(i), onmouseleave: () => dayRing.point(-1),
      onfocusin: () => dayRing.point(i), onfocusout: () => dayRing.point(-1),
    }),
    // Anywhere else on the row: look at the problem without starting the timer.
    onclick: (e) => { if (!e.target.closest('a, button')) location.hash = `#/problem/${p.number}`; },
  },
  mark(filled(p), p.level.toLowerCase()),
  h('div', { class: 'what' },
    h('a', { class: 'name', href: `#/problem/${p.number}` }, `${p.number} ${p.title}`),
    h('p', {}, p.result === 'not-yet' ? `Not yet solved${p.seconds ? `, ${clock(p.seconds)} spent` : ''}` : p.reason ?? 'From an earlier day.')),
  meta(p.level, p.minutes),
  action(p, next));

  state.problems.forEach((p, i) => rows.push(step(p, i, i === nextProblem)));

  const lessonRow = lesson ? h('li', {
    class: 'step' + (lessonDue ? ' next' : ''),
    onclick: (e) => { if (!e.target.closest('a')) location.hash = `#/lesson/${lesson.day}`; },
  },
    mark(!lessonDue, 'lesson'),
    h('div', { class: 'what' },
      h('a', { class: 'name', href: `#/lesson/${lesson.day}` }, lesson.title),
      h('p', {}, lessonDue ? 'Read it before the problems.' : 'Read.')),
    meta(null, lesson.minutes),
    h('a', { class: lessonDue ? 'button primary' : 'button', href: `#/lesson/${lesson.day}` }, lessonDue ? 'Read' : 'Read again')) : null;

  const page = h('div', { class: 'today' },
    h('div', { class: 'today-head' },
      h('h1', {}, state.title),
      state.yesterday ? h('p', { class: 'said' }, state.yesterday) : null,
      state.rest ? h('p', { class: 'said' }, 'A rest day. The problems are here if you want them.') : null),
    h('div', { class: 'ring-side' }, dayRing.node),
    h('ol', { class: 'list steps' }, lessonRow, rows),
    h('div', { class: 'today-foot' },
      h('p', { class: 'day-line' },
        h('span', {}, `Day ${state.planDay} of ${state.planDays}`),
        h('span', {}, state.streak === 1 ? '1 day in a row' : `${state.streak} days in a row`),
        state.ends ? h('span', {}, `Done by ${date(state.ends)}`) : null),
      solved === state.problems.length
        ? h('p', { class: 'said' }, `All ${state.problems.length} are solved. ${state.tomorrow ? `Tomorrow: ${state.tomorrow}.` : 'That was the last day of the plan.'}`) : null,
      state.leftOver.length
        ? h('section', { class: 'left-over' },
          h('h2', {}, 'Left over from earlier days'),
          h('ol', { class: 'list' }, state.leftOver.map((p) => step(p, -1, false))))
        : null));
  page.dispose = () => dayRing.dispose();
  return page;
}
