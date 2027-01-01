// The first visit, on one screen: the ring, what this is, and where to start.
import { api, example, firstDay, h, trouble } from './ui.js';
import { ring } from './ring.js';

export async function welcomePage(startNow) {
  const parts = (await firstDay()).map((level) => ({ level, solved: true }));
  const finished = ring(parts, { title: 'A finished day: the ring of five is closed' });

  const start = h('button', {
    type: 'button', class: 'primary',
    onclick: async () => {
      try {
        // Asking for today fixes the first set, and from then on this address shows Today.
        await api('state');
        startNow();
      } catch (error) {
        trouble(error.message);
      }
    },
  }, 'Start day 1');

  const page = h('div', { class: 'welcome' },
    h('figure', {}, finished.node, h('figcaption', {}, 'A finished day')),
    h('div', {},
      h('h1', {}, 'Five LeetCode problems a day for 30 days, and a ring that closes when you have solved them.'),
      h('p', { class: 'said' }, 'Each day starts with a short lesson. Each problem has a timer, three hints and, afterwards, an explanation.'),
      h('div', { class: 'go' }, start, h('a', { class: 'button', href: '#/bring' }, 'I have solved some already')),
      h('p', {}, h('a', { href: example.start }, 'See an example month')),
      h('p', { class: 'note-line' }, 'Your ticks stay in this browser. Problem Wall is not made or supported by LeetCode.')));
  page.dispose = () => finished.dispose();
  return page;
}
