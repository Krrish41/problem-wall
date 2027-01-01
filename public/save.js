// Save the progress to a file, and load one. Only the website shows this.
import { h } from './ui.js';

const line = (s) => `${s.days} day${s.days === 1 ? '' : 's'}, ${s.ticks} tick${s.ticks === 1 ? '' : 's'}, ` +
  `${s.solved} problem${s.solved === 1 ? '' : 's'} solved`;

function download({ name, text }) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  h('a', { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

// A button that reads a saved file, says in numbers what it brings, and asks before loading.
export function loadControls(files, trouble, words, done = () => { location.hash = '#/'; }) {
  const ask = h('div', { class: 'ask-load' });
  const input = h('input', {
    type: 'file', accept: '.json,application/json', hidden: true,
    onchange: async () => {
      const [file] = input.files;
      input.value = '';
      if (!file) return;
      try {
        const found = files.preview(await file.text());
        trouble('');
        ask.replaceChildren(
          h('p', {}, `${file.name} brings ${found.fresh} new ${found.fresh === 1 ? 'entry' : 'entries'}. Nothing is lost.`),
          h('p', {}, `Now: ${line(found.before)}.`),
          h('p', {}, `Afterwards: ${line(found.after)}.`),
          h('div', { class: 'go' },
            h('button', {
              type: 'button', class: 'primary',
              onclick: () => {
                try {
                  found.apply();
                  done();
                } catch (error) {
                  trouble(error.message);
                }
              },
            }, 'Load it'),
            h('button', { type: 'button', onclick: () => ask.replaceChildren() }, 'Cancel')));
      } catch (error) {
        ask.replaceChildren();
        trouble(error.message);
      }
    },
  });
  return { button: h('button', { type: 'button', onclick: () => input.click() }, words), rest: [input, ask] };
}

export function fileSection(files, trouble) {
  const load = loadControls(files, trouble, 'Load from a file');
  return h('section', { class: 'files' },
    h('h2', {}, 'Your progress file'),
    h('p', {}, 'Your ticks are kept in this browser only. Save them to a file now and then, and to move them to another browser.'),
    h('div', { class: 'go' },
      h('button', {
        type: 'button',
        onclick: () => {
          try {
            download(files.save());
            trouble('');
          } catch (error) {
            trouble(error.message);
          }
        },
      }, 'Save to a file'),
      load.button),
    load.rest);
}

// How many problems a day has, and which days of the week are free.
export async function daySection(api, trouble) {
  const now = await api('settings');
  let perDay = now.perDay;
  const count = h('output', { 'aria-live': 'polite' }, String(perDay));
  const step = (by, sign, words) => h('button', {
    type: 'button', 'aria-label': words,
    onclick: () => { perDay = Math.min(10, Math.max(1, perDay + by)); count.textContent = String(perDay); },
  }, sign);
  const plates = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((name, i) => {
    const plate = h('button', {
      type: 'button', 'data-day': (i + 1) % 7, 'aria-pressed': String(now.restDays.includes((i + 1) % 7)),
      onclick: () => plate.setAttribute('aria-pressed', String(plate.getAttribute('aria-pressed') !== 'true')),
    }, h('b', {}, name), h('span', { 'aria-hidden': 'true' }));
    return plate;
  });
  const said = h('p', { class: 'muted', 'aria-live': 'polite' });
  return h('section', { class: 'files' },
    h('h2', {}, 'Your days'),
    h('h3', {}, 'Problems a day'),
    h('div', { class: 'count' }, step(-1, '−', 'One problem fewer'), count, step(1, '+', 'One problem more')),
    h('h3', {}, 'Rest days: tap the days you want free'),
    h('div', { class: 'rest-days' }, plates),
    h('button', {
      type: 'button',
      onclick: async () => {
        const restDays = plates.filter((p) => p.getAttribute('aria-pressed') === 'true').map((p) => Number(p.dataset.day));
        if (restDays.length > 6) return trouble('At least one day of the week has to be a practice day.');
        try {
          await api('settings', { perDay, restDays });
          trouble('');
          said.textContent = 'Saved. Problems already given out stay; this counts from the next set on.';
        } catch (error) {
          trouble(error.message);
        }
      },
    }, 'Save these'),
    said);
}
