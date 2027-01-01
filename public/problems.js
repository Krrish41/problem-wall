// Every problem of the plan as a tile, grouped by topic. A tile fills with its level's
// colour once the problem is solved. A problem solved before can be marked by hand.
import { api, h, files, trouble } from './ui.js';

const SHOW = [['all', 'All'], ['open', 'Open'], ['solved', 'Solved']];

export async function problemsPage() {
  const data = await api('problems');
  let solved = data.solved;
  let show = 'all';
  let query = '';
  const count = h('span', {});
  const none = h('p', { class: 'said', hidden: true }, 'No problem fits this search.');

  const tiles = [];
  const groups = data.groups.map((group) => {
    const head = h('span', {});
    const own = group.problems.map((p) => {
      const tile = { ...p, done: p.state === 'solved' };
      const link = h('a', { href: `#/problem/${p.number}` }, h('b', {}, String(p.number)), h('span', {}, p.title), h('em', {}, p.level));
      // Solved here by a tick: nothing to mark by hand.
      const mark = tile.done && !p.before ? null : h('button', {
        type: 'button', class: 'hand',
        onclick: async () => {
          try {
            const now = await api(`problem/${p.number}/before`, { solved: !tile.done });
            tile.done = now.before;
            solved += tile.done ? 1 : -1;
            draw();
          } catch (error) {
            trouble(error.message);
          }
        },
      }, h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('path', { d: 'M5 12.5l4.5 4.5L19 7.5' })));
      tile.mark = mark;
      tile.node = h('li', { class: `tile ${p.level.toLowerCase()}` }, link, mark);
      tiles.push(tile);
      return tile;
    });
    const node = h('section', { class: 'group' }, h('h2', {}, group.name, ' ', head), h('ul', {}, own.map((t) => t.node)));
    return { node, head, own };
  });

  function draw() {
    count.textContent = `${solved} of ${data.total} solved.`;
    for (const tile of tiles) {
      tile.node.classList.toggle('done', tile.done);
      if (tile.mark) {
        tile.mark.setAttribute('aria-pressed', String(tile.done));
        const words = tile.done ? `Take back: ${tile.number} was not solved before` : `Mark ${tile.number} as solved before`;
        tile.mark.setAttribute('aria-label', words);
        tile.mark.title = tile.done ? 'Take the mark back' : 'Mark as solved before';
      }
      const fits = `${tile.number} ${tile.title}`.toLowerCase().includes(query) &&
        (show === 'all' || (show === 'solved') === tile.done);
      tile.node.hidden = !fits;
    }
    for (const g of groups) {
      g.head.textContent = `${g.own.filter((t) => t.done).length} of ${g.own.length}`;
      g.node.hidden = g.own.every((t) => t.node.hidden);
    }
    none.hidden = tiles.some((t) => !t.node.hidden);
    for (const tab of tabs) tab.setAttribute('aria-pressed', String(tab.dataset.show === show));
  }

  const tabs = SHOW.map(([id, name]) => h('button', {
    type: 'button', class: 'tab', 'data-show': id, onclick: () => { show = id; draw(); },
  }, name));
  const search = h('input', {
    type: 'search', 'aria-label': 'Search by number or name', placeholder: 'Number or name', autocomplete: 'off',
    oninput: (e) => { query = e.target.value.trim().toLowerCase(); draw(); },
  });

  draw();
  return h('div', { class: 'problems-page' },
    files.empty() ? h('a', { class: 'button back', href: '#/' }, '← Back to today') : null,
    h('h1', {}, 'Problems'),
    h('p', { class: 'said' }, 'One tile for each problem. It fills when you have solved it. ', count,
      ' Solved one elsewhere? Press the circle on its tile.'),
    h('div', { class: 'filters' }, h('span', { class: 'tabs' }, tabs), search),
    none,
    groups.map((g) => g.node));
}
