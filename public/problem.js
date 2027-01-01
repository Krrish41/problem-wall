// One problem: on the left what it asks and, once it is open, the explanation. On the
// right today's ring, the timer, three hints and the tick.
import { api, backButton, files, from, h, javaCode, javaNoted, resultWord, ticking, trouble } from './ui.js';
import { flatRing } from './ring.js';
import { stepper } from './steps.js';

const hintNames = ['A question to think about', 'The idea', 'The steps in words'];

export async function problemPage(number) {
  const page = h('div', { class: 'detail' });
  let problem = await api(`problem/${number}`);
  // Somebody who has not started has no day, and looking must not start one.
  const day = files.empty() ? null : await api('state');
  let tries = 1;
  let note = '';
  // Kept across redraws, so that a tick or a pause does not set the picture back.
  let steps = null;

  async function send(action, body = {}) {
    try {
      problem = await api(`problem/${number}/${action}`, body);
      trouble('');
      if (action === 'tick' && problem.result === 'solved') {
        // Today shows the part filling, and the ring closing after the last one.
        from.fresh = number;
        if (problem.dayDone) {
          location.hash = '#/';
          return;
        }
      }
      draw();
    } catch (error) {
      trouble(error.message);
    }
  }

  // After "not yet" you can go on; after "solved" or giving up the problem is done for today.
  const over = () => problem.result === 'solved' || problem.result === 'gave-up';
  const started = () => problem.running || problem.seconds > 0 || Boolean(problem.result);

  // Only for one of today's: the day's ring with this problem's part marked.
  function dayRing() {
    const own = day?.problems.findIndex((p) => p.number === number) ?? -1;
    if (own < 0) return null;
    const filled = (p) => p.number === number
      ? problem.result === 'solved' || problem.before
      : p.result === 'solved' || Boolean(p.before);
    const parts = day.problems.map((p) => ({ level: p.level, solved: filled(p) }));
    return h('div', { class: 'where' },
      flatRing(parts, { size: 112, width: 13, mark: own }),
      h('p', {}, `Number ${own + 1} of today’s ${parts.length}.`));
  }

  function timer() {
    return h('div', { class: 'timer' },
      ticking(h('span', { class: 'time' }), problem.seconds, problem.running),
      over() ? null : h('button', { type: 'button', onclick: () => send('timer', { action: problem.running ? 'pause' : 'start' }) },
        problem.running ? 'Pause' : problem.seconds ? 'Go on' : 'Start timer'));
  }

  function hints() {
    return h('section', { class: 'card' },
      h('h2', {}, 'Hints'),
      h('ol', { class: 'hints' },
        problem.hints.map((text, i) => h('li', {}, h('h3', {}, hintNames[i]), h('p', {}, text)))),
      problem.hints.length < problem.hintCount
        ? h('button', { type: 'button', onclick: () => send('hint') }, `Show hint ${problem.hints.length + 1} of ${problem.hintCount}`)
        : null);
  }

  function ticked() {
    return h('section', { class: 'card tick' },
      h('h2', {}, `Ticked today: ${resultWord[problem.result]}`),
      h('div', { class: 'pair' },
        h('a', { class: 'button primary', href: from.hash }, `Back to ${from.name}`),
        h('button', { type: 'button', onclick: () => send('undo') }, 'Take the tick back')));
  }

  function tickForm() {
    const count = h('output', {}, String(tries));
    const step = (by) => () => { tries = Math.max(1, tries + by); count.textContent = tries; };
    const line = h('input', {
      type: 'text', maxlength: 300, value: note, id: 'note', autocomplete: 'off',
      oninput: (e) => { note = e.target.value; },
    });
    const give = (result) => () => send('tick', { result, tries, note });
    const button = h('button', { type: 'button', class: 'wide', onclick: give('gave-up') }, 'Give up and read the solution');

    // The button opens by itself when the timer reaches 20 minutes.
    const drawn = Date.now();
    const why = h('p', { class: 'small' });
    const opens = () => {
      const left = problem.giveUpAfter - problem.spentToday - (problem.result ? 0 : problem.seconds) - (problem.running ? Math.round((Date.now() - drawn) / 1000) : 0);
      button.disabled = left > 0;
      why.textContent = left > 0 ? `Giving up opens after 20 minutes on the timer: ${Math.ceil(left / 60)} to go.` : '';
    };
    const every = setInterval(() => (button.isConnected ? opens() : clearInterval(every)), 5000);
    opens();

    return h('section', { class: 'card tick' },
      h('h2', {}, problem.result ? 'Not yet so far. How did it go now?' : 'How did it go?'),
      h('div', { class: 'count' },
        h('span', {}, 'Submissions'),
        h('button', { type: 'button', 'aria-label': 'One submission less', onclick: step(-1) }, '−'),
        count,
        h('button', { type: 'button', 'aria-label': 'One submission more', onclick: step(1) }, '+')),
      h('label', { for: 'note' }, 'What had you missed? (if you like)'),
      line,
      h('div', { class: 'pair' },
        h('button', { type: 'button', class: started() ? 'primary' : null, onclick: give('solved') }, 'Solved'),
        h('button', { type: 'button', onclick: give('not-yet') }, 'Not yet')),
      problem.result ? h('button', { type: 'button', class: 'wide', onclick: () => send('undo') }, 'Take the last tick back') : null,
      button, why);
  }

  // Solved somewhere else: marked by hand, without a tick and without a time.
  function before() {
    if (problem.attempts.some((a) => a.result === 'solved')) return null;
    return h('button', {
      type: 'button', class: 'wide', 'aria-pressed': String(problem.before),
      onclick: () => send('before', { solved: !problem.before }),
    }, problem.before ? 'Solved before: take the mark back' : 'I solved this before');
  }

  const part = (title, ...children) => h('section', {}, h('h2', {}, title), children);
  const list = (items) => h('ul', {}, items.map((text) => h('li', {}, text)));

  function explanation() {
    const { spot, why, time, space, java, lines, mistakes, say, frames } = problem.solution;
    if (frames?.length) steps ??= stepper(frames);
    return h('div', { class: 'solution' },
      spot.length ? part('How do you recognise it?', list(spot)) : null,
      steps ? h('section', { class: 'walk', onkeydown: (e) => steps.key(e) }, h('h2', {}, 'Step through it'), steps.parts) : null,
      part('Why does it work?', why.map((text) => h('p', {}, text))),
      java ? part('The Java', lines.length ? javaNoted(java, lines) : javaCode(java)) : null,
      h('dl', {}, h('dt', {}, 'Time'), h('dd', {}, time), h('dt', {}, 'Extra memory'), h('dd', {}, space)),
      mistakes.length ? part('Where do people go wrong?', list(mistakes)) : null,
      say ? part('Say it in an interview', h('p', {}, say)) : null);
  }

  function record() {
    if (!problem.history?.submissions && !problem.attempts.length) return null;
    const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
    return part('Your record',
      problem.history?.submissions
        ? h('p', {}, `On LeetCode: ${many(problem.history.submissions, 'submission')}, ` +
          `${problem.history.solved ? 'solved' : 'not solved'}, last on ${problem.history.last}.`)
        : null,
      h('ul', {}, problem.attempts.map((a) =>
        h('li', {}, `${a.dateText}: ${resultWord[a.result]}, ${Math.round(a.seconds / 60)} min, ` +
          `${many(a.tries, 'submission')}, ${many(a.hints, 'hint')}.${a.note ? ' ' + a.note : ''}`))));
  }

  function draw() {
    const open = problem.solutionOpen && problem.solution;
    if (!open) steps = null;
    page.replaceChildren(
      backButton(),
      h('article', {},
        h('h1', {}, `${problem.number} ${problem.title}`),
        h('p', { class: 'sum' }, h('span', { class: `level ${problem.level.toLowerCase()}` }, problem.level),
          problem.topic ? h('span', {}, problem.topic) : null),
        problem.ask ? h('p', { class: 'ask' }, problem.ask) : null,
        h('div', { class: 'go' },
          h('a', {
            class: started() ? 'button' : 'button primary', href: problem.url, target: '_blank', rel: 'noreferrer',
            onclick: () => { if (!over()) send('timer', { action: 'start' }); },
          }, 'Open on LeetCode')),
        problem.ask ? null : h('p', { class: 'said' }, 'There is no explanation for this problem here. The link and your record are.'),
        open ? explanation() : problem.hintCount
          ? h('p', { class: 'said' }, 'The solution opens when you tick Solved, or when you give up after 20 minutes.')
          : null,
        record()),
      h('aside', {},
        dayRing(),
        timer(),
        problem.hintCount ? hints() : null,
        over() ? ticked() : tickForm(),
        before()));
  }

  draw();
  return page;
}
