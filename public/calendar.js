// The calendar: the ring of each day, small. A month with the chosen day beside it, or a
// year of twelve small months. The arrow keys move from day to day.
import { api, h, resultWord, trouble } from './ui.js';
import { flatRing } from './ring.js';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const STATES = {
  full: 'All solved', half: 'Some solved', missed: 'Missed', open: 'Today, nothing ticked yet',
  rest: 'Rest day', future: 'Still to come', none: 'Before you started',
};
const KEYS = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

const noon = (date) => new Date(date + 'T12:00:00Z');
const shift = (date, by) => {
  const d = noon(date);
  d.setUTCDate(d.getUTCDate() + by);
  return d.toISOString().slice(0, 10);
};
const words = (date) => noon(date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });

const cross = () => h('svg', { viewBox: '0 0 24 24', class: 'in cross' }, h('path', { d: 'M7 7l10 10M17 7L7 17' }));
const check = () => h('svg', { viewBox: '0 0 24 24', class: 'in check' }, h('path', { d: 'M5 12.5l4.5 4.5L19 7.5' }));

// What is drawn in a day's place: its ring, with a tick or a cross in it.
function sign(day, size, width) {
  if (day.state === 'none') return h('span', { class: 'sign' });
  const ringed = day.parts.length
    ? flatRing(day.parts, { size, width })
    : h('svg', { class: 'flat-ring empty', viewBox: `0 0 ${size} ${size}`, 'aria-hidden': 'true' },
      h('circle', { cx: size / 2, cy: size / 2, r: (size - width) / 2, fill: 'none', 'stroke-width': width / 2 }));
  return h('span', { class: 'sign' }, ringed,
    day.state === 'missed' && !day.madeUp ? cross() : null,
    day.state === 'full' || day.madeUp ? check() : null);
}

// With an example, the same page shows its made-up month instead of the stored days.
export async function calendarPage(start, example = null) {
  const ask = example?.api ?? api;
  const base = example ? '#/example' : '#/calendar';
  const years = new Map();
  const load = async (year) => {
    if (!years.has(year)) years.set(year, await ask(`calendar/${year}`));
    return years.get(year);
  };
  const first = await ask(start ? `calendar/${start.slice(0, 4)}` : 'calendar');
  years.set(first.year, first);
  const today = first.today;
  let chosen = /^\d{4}-\d\d-\d\d$/.test(start ?? '') ? start
    : /^\d{4}-\d\d$/.test(start ?? '') && start !== today.slice(0, 7) ? `${start}-01` : today;
  let view = 'month';
  let asked = 0;

  const title = h('h1', { 'aria-live': 'polite' });
  const grid = h('div', { class: 'cal-main' });
  const panel = h('aside', { class: 'day-panel card', 'aria-live': 'polite' });
  const button = (label, act, extra = {}) => h('button', { type: 'button', onclick: act, ...extra }, label);
  const monthTab = button('Month', () => setView('month'), { class: 'tab' });
  const yearTab = button('Year', () => setView('year'), { class: 'tab' });
  const line = h('p', { class: 'said' },
    [first.streak > 1 ? `${first.streak} days in a row.` : '', first.finish ?? ''].join(' ').trim());

  const root = h('div', { class: 'calendar' },
    example ? h('div', { class: 'example-bar' },
      h('p', {}, 'An example month: made-up days. Nothing here is saved.'),
      h('a', { class: 'button primary', href: '#/' }, 'End the example')) : null,
    h('div', { class: 'cal-head' },
      title,
      button('‹', () => step(-1), { class: 'square', 'aria-label': 'Earlier' }),
      button('›', () => step(1), { class: 'square', 'aria-label': 'Later' }),
      button('Today', () => choose(today)),
      h('span', { class: 'tabs' }, monthTab, yearTab),
      example ? null : line),
    grid, panel);

  const setView = (next) => { view = next; draw(); };
  const step = (by) => {
    const d = noon(chosen.slice(0, 7) + '-01');
    if (view === 'year') d.setUTCFullYear(d.getUTCFullYear() + by);
    else d.setUTCMonth(d.getUTCMonth() + by);
    const month = d.toISOString().slice(0, 7);
    choose(month === today.slice(0, 7) ? today : `${month}-01`);
  };
  const choose = (date, focus = false) => {
    chosen = date;
    draw(focus);
  };

  const cell = (day, small) => h('button', {
    type: 'button',
    class: `date ${day.state}` + (day.date === today ? ' now' : ''),
    'aria-pressed': String(day.date === chosen),
    'aria-label': `${words(day.date)}: ${STATES[day.state]}`,
    'data-date': day.date,
    tabindex: day.date === chosen ? 0 : -1,
    onclick: () => choose(day.date),
  },
  small ? null : h('b', {}, String(Number(day.date.slice(8)))),
  sign(day, small ? 20 : 56, small ? 4 : 8));

  function monthBlock(data, month, small) {
    const key = `${data.year}-${String(month + 1).padStart(2, '0')}`;
    const own = data.days.filter((d) => d.date.startsWith(key));
    const lead = (noon(own[0].date).getUTCDay() + 6) % 7;
    return h('div', { class: small ? 'little' : 'month' },
      small ? button(MONTHS[month], () => { view = 'month'; choose(key === today.slice(0, 7) ? today : `${key}-01`); }, { class: 'little-name' }) : null,
      h('div', { class: 'week' },
        small ? null : WEEK.map((n) => h('span', { class: 'weekday' }, n)),
        Array.from({ length: lead }, () => h('span')),
        own.map((d) => cell(d, small))));
  }

  async function draw(focus = false) {
    const mine = ++asked;
    const year = Number(chosen.slice(0, 4));
    const month = Number(chosen.slice(5, 7)) - 1;
    try {
      const data = await load(year);
      const day = await ask(`day/${chosen}`);
      if (mine !== asked) return;
      title.textContent = view === 'year' ? String(year) : `${MONTHS[month]} ${year}`;
      monthTab.setAttribute('aria-pressed', String(view === 'month'));
      yearTab.setAttribute('aria-pressed', String(view === 'year'));
      grid.replaceChildren(view === 'year'
        ? h('div', { class: 'year' }, MONTHS.map((_, i) => monthBlock(data, i, true)))
        : monthBlock(data, month, false));
      panelFor(day, data.days.find((d) => d.date === chosen));
      if (focus) grid.querySelector(`[data-date="${chosen}"]`)?.focus({ preventScroll: true });
      // The address names the day, without asking for the page again.
      if (root.isConnected) window.history.replaceState(null, '', chosen === today && view === 'month' ? base : `${base}/${chosen}`);
    } catch (error) {
      trouble(error.message);
    }
  }

  function panelFor(day, info) {
    const row = (p) => {
      const what = p.result
        ? `${resultWord[p.result]}${p.minutes ? `, ${p.minutes} min` : ''}${p.hints ? `, ${p.hints} hint${p.hints === 1 ? '' : 's'}` : ''}`
        : p.before ? 'Solved before' : 'Not ticked';
      return h('li', {},
        h('i', { class: `mark ${p.level.toLowerCase()}` + (p.result === 'solved' || p.before ? ' full' : ''), 'aria-hidden': 'true' }),
        h('div', { class: 'what' },
          h('a', { class: 'name', href: `#/problem/${p.number}` }, `${p.number} ${p.title}`),
          h('p', {}, `${p.level}. ${what}.`)));
    };
    const planned = (info.topic ? ` Planned: ${info.topic}.` : '') +
      (day.problems.some((p) => p.extra) ? ' Solve these to make the day up.' : '');
    panel.replaceChildren(...[
      h('h2', {}, words(day.date)),
      h('p', {}, `${STATES[day.state]}${day.madeUp ? ', made up later' : ''}.${planned}`),
      day.problems.length ? h('ul', { class: 'day-list' }, day.problems.map(row)) : null,
      day.canMakeUp ? button('Make this day up', async () => {
        try {
          await api(`makeup/${day.date}`, {});
          years.clear();
          draw();
        } catch (error) {
          trouble(error.message);
        }
      }, { class: 'primary' }) : null,
    ].filter(Boolean));
  }

  const keys = (e) => {
    if (e.target.matches('input, textarea') || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === 'Escape' && view === 'year') setView('month');
    if (!(e.key in KEYS)) return;
    e.preventDefault();
    choose(shift(chosen, KEYS[e.key]), true);
  };
  window.addEventListener('keydown', keys);
  root.dispose = () => window.removeEventListener('keydown', keys);

  await draw();
  return root;
}
