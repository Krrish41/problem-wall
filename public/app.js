// Which page the address asks for, and where "back" leads.
import { example, files, from, h, trouble } from './ui.js';

// A page's code is fetched when the page is first opened, so that the first view stays small.
const calendarPage = async (...a) => (await import('./calendar.js')).calendarPage(...a);
const bringPage = async () => (await import('./bring.js')).bringPage();
const lessonPage = async (day) => (await import('./lesson.js')).lessonPage(day);
const problemPage = async (number) => (await import('./problem.js')).problemPage(number);
const problemsPage = async () => (await import('./problems.js')).problemsPage();
const progressPage = async () => (await import('./progress.js')).progressPage();
const todayPage = async () => (await import('./today.js')).todayPage();
const welcomePage = async (startNow) => (await import('./welcome.js')).welcomePage(startNow);

const routes = [
  [/^#\/calendar(?:\/([\d-]+))?$/, (what) => calendarPage(what), 'calendar'],
  [/^#\/example(?:\/([\d-]+))?$/, (what) => calendarPage(what, example), 'calendar'],
  [/^#\/problems$/, () => problemsPage(), 'problems'],
  [/^#\/progress$/, () => progressPage(), 'progress'],
  [/^#\/bring$/, () => bringPage(), 'progress'],
  // One lesson or one problem keeps the menu mark of the page it was opened from.
  [/^#\/lesson\/(\d+)$/, (day) => lessonPage(Number(day)), null],
  [/^#\/problem\/(\d+)$/, (number) => problemPage(Number(number)), null],
];
const detail = /^#\/(lesson|problem)\//;
const find = (hash) => routes.find(([pattern]) => pattern.test(hash));

let asked = 0;

async function show(keepScroll) {
  const mine = ++asked;
  const hash = location.hash;
  // The plain address is the first page until something is stored, then it is Today.
  const stranger = files.empty();
  const route = find(hash);
  const page = route ? () => route[1](...hash.match(route[0]).slice(1))
    : stranger ? () => welcomePage(() => show()) : () => todayPage();
  const nav = route ? route[2] ?? from.name : 'today';
  // Somebody who has not started gets no menu: a look at the calendar would start the plan.
  document.body.classList.toggle('stranger', stranger);
  try {
    const node = await page();
    if (mine !== asked) {
      node.dispose?.();
      return;
    }
    const place = document.getElementById('page');
    place.firstElementChild?.dispose?.();
    place.replaceChildren(node);
    trouble('');
    if (!keepScroll) window.scrollTo(0, 0);
  } catch (error) {
    if (mine !== asked) return;
    trouble(error.message);
    document.getElementById('page').replaceChildren(h('a', { class: 'button', href: '#/', onclick: () => show() }, 'Try again'));
  }
  for (const link of document.querySelectorAll('nav a')) {
    link.toggleAttribute('aria-current', link.dataset.page === nav);
  }
}

window.addEventListener('hashchange', (e) => {
  const old = e.oldURL ? new URL(e.oldURL).hash : null;
  if (old !== null && !detail.test(old)) {
    from.hash = old || '#/';
    from.name = find(old)?.[2] ?? 'today';
  }
  show(!e.oldURL);
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && detail.test(location.hash) && !e.target.matches('input, textarea')) location.hash = from.hash;
});
// Back from the LeetCode tab: the times on the screen are fetched again.
document.addEventListener('visibilitychange', () => {
  const typing = document.activeElement?.matches('input, textarea') || document.getElementById('note')?.value;
  if (!document.hidden && !typing && !/^#\/(lesson|calendar|example|bring)/.test(location.hash) && !files.empty()) show(true);
});
show();
