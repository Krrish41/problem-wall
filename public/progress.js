// Progress: charts with their finding as the title, what comes back, and your data.
import { api, h, files, trouble } from './ui.js';
import { daySection, fileSection } from './save.js';
import { bringBox } from './bring.js';
import { facts } from './facts.js';
import { COLOURS, ring } from './ring.js';

const LEVELS = ['Easy', 'Medium', 'Hard'];
// How it was solved is not a level: shades of grey, the lightest for "alone".
const HELP = { Alone: '#f3f3f1', 'With hints': '#9a9a95', 'After the solution': '#5f5f5b' };

const card = (title, body, extra = {}) => h('section', { class: 'card', ...extra }, h('h2', {}, title), body);
const row = (...cards) => {
  const own = cards.filter(Boolean);
  return own.length ? h('div', { class: 'cards' }, own) : null;
};

// A round chart: the same ring as on Today, each part as large as its count, with the
// total in the middle and the names beside it.
function round(rings, parts, colours, middle, title) {
  const drawn = ring(parts.filter((p) => p.count).map((p) => ({ colour: colours[p.name], count: p.count, solved: true })),
    { middle, title });
  rings.push(drawn);
  return h('div', { class: 'round' },
    drawn.node,
    h('ul', {}, parts.map((p) => h('li', {},
      h('i', { style: `background:${colours[p.name]}` }), h('span', {}, p.name), h('b', {}, String(p.count))))));
}

const bars = (parts, share, words, colour) => h('ul', { class: 'bars' }, parts.map((p) => h('li', {},
  h('span', {}, p.name),
  h('span', { class: 'track' }, p.count ? h('i', { style: `width:${100 * share(p)}%;background:${colour(p)}` }) : null),
  h('b', {}, words(p)))));

// A column a month or a week, stacked in the three level colours.
const columns = ({ unit, parts, best }) => [
  h('ol', { class: `columns ${unit}s` }, parts.map((p) => h('li', {
    title: LEVELS.map((l) => `${p.levels[l]} ${l.toLowerCase()}`).join(', '),
  },
  h('b', {}, String(p.count)),
  h('span', { class: 'column' }, p.count ? h('span', { class: 'stack', style: `height:${(100 * p.count) / best}%` },
    LEVELS.filter((l) => p.levels[l]).map((l) => h('i', { style: `flex:${p.levels[l]};background:${COLOURS[l]}` }))) : null),
  h('span', {}, p.name, h('small', {}, p.sub))))),
  h('ul', { class: 'legend' }, LEVELS.map((l) => h('li', {}, h('i', { style: `background:${COLOURS[l]}` }), l))),
];

const comes = (list) => card('Coming back for practice', [
  h('p', { class: 'rule' }, 'A problem comes back if you needed a hint or the solution: after 3, 7 and 21 days, two a day at most.'),
  h('ul', { class: 'comes' }, list.slice(0, 5).map((c) => h('li', {},
    h('a', { href: `#/problem/${c.number}` }, `${c.number} ${c.title}`),
    h('span', {}, c.dueText.replace(/ \d{4}$/, '')))),
  list.length > 5 ? h('li', { class: 'more' }, `and ${list.length - 5} more`) : null),
]);

export async function progressPage() {
  if (!files.empty()) await api('state');
  const [log, data, days] = await Promise.all([api('log'), api('graphs'), daySection(api, trouble)]);
  const f = facts(data, log);
  const rings = [];
  const again = () => window.dispatchEvent(new Event('hashchange'));

  const yours = row(
    h('section', { class: 'card' }, ...fileSection(files, trouble).childNodes),
    card('Bring in from LeetCode', bringBox(again)),
    h('section', { class: 'card' }, ...days.childNodes));
  const note = h('p', { class: 'note-line' }, 'Problem Wall is not made or supported by LeetCode.');

  const page = h('div', { class: 'progress-page' }, h('h1', {}, 'Progress'));
  if (!f.levels) {
    page.append(h('section', { class: 'card nothing' },
      h('h2', {}, 'Nothing solved yet'),
      h('p', {}, 'The charts show up with your first tick. There are two ways to start.'),
      h('div', { class: 'go' },
        h('a', { class: 'button primary', href: '#/' }, 'Go to today'),
        h('a', { class: 'button', href: '#/bring' }, 'I have solved some already'))),
    yours, note);
    return page;
  }

  page.append(...[
    row(
      card(f.levels.title, [
        round(rings, f.levels.parts, COLOURS, [f.levels.solved, `of ${f.levels.total}`], f.levels.title),
        data.beyond ? h('p', { class: 'rule' }, `And ${data.beyond} solved that ${data.beyond === 1 ? 'is' : 'are'} not in the plan.`) : null,
      ], { class: 'card levels' }),
      f.when && card(f.when.title, [
        h('p', { class: 'rule' }, 'When you solved them, also those outside the plan. One you brought in counts on the day of its last submission.'),
        columns(f.when),
      ].flat(), { class: 'card wide' })),
    row(
      f.help && card(f.help.title,
        round(rings, f.help.parts, HELP, [f.help.ticks, f.help.ticks === 1 ? 'tick' : 'ticks'], f.help.title)),
      f.minutes && card(f.minutes.title, bars(f.minutes.parts,
        (p) => p.minutes / Math.max(...f.minutes.parts.map((q) => q.minutes)), (p) => `${p.minutes} min`, (p) => COLOURS[p.name]),
      { class: 'card middle' }),
      log.comesBack.length ? comes(log.comesBack) : null),
    f.topics && row(card(f.topics.title, h('div', { class: 'topics' },
      bars(f.topics.parts, (p) => p.count / p.total, (p) => `${p.count} of ${p.total}`, () => '#d9d9d5')))),
    yours,
    note,
  ].filter(Boolean));
  page.dispose = () => rings.forEach((r) => r.dispose());
  return page;
}
