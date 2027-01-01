// Bring in what was solved on LeetCode before: copied from their progress page and
// pasted here. It is read in the browser and shown in numbers before anything is saved.
import { bring, h, trouble } from './ui.js';

export function bringBox(done) {
  const said = h('div', { class: 'found', 'aria-live': 'polite' });
  const text = h('textarea', {
    rows: 3, spellcheck: 'false', 'aria-label': 'The table copied from LeetCode', placeholder: 'Paste the table here',
  });
  const clear = () => { text.value = ''; said.replaceChildren(); };
  let asked = 0;

  text.addEventListener('input', async () => {
    const mine = ++asked;
    if (!text.value.trim()) return said.replaceChildren();
    try {
      const found = await bring(text.value);
      if (mine !== asked) return;
      if (!found.rows) {
        said.replaceChildren(h('p', {}, 'No rows found. Copy the whole table, with date, problem, level and result.'));
        return;
      }
      said.replaceChildren(...[
        h('p', { class: 'numbers' },
          `${found.solved} solved, ${found.planned} of them ${found.planned === 1 ? 'is' : 'are'} in this plan.`),
        h('div', { class: 'go' },
          h('button', {
            type: 'button', class: 'primary',
            onclick: () => {
              try {
                found.apply();
                clear();
                done(found);
              } catch (error) {
                trouble(error.message);
              }
            },
          }, 'Add them'),
          h('button', { type: 'button', onclick: clear }, 'Cancel')),
      ]);
    } catch (error) {
      trouble(error.message);
    }
  });

  return [
    h('p', {}, 'Linking an account is not possible: LeetCode offers no official way, and its terms forbid scraping. This works:'),
    h('p', {}, 'Sign in, open ',
      h('a', { href: 'https://leetcode.com/progress/', target: '_blank', rel: 'noreferrer' }, 'leetcode.com/progress'),
      ', select the table, copy it and paste it below. Several pages one after another are fine. Nothing leaves this browser.'),
    text,
    said,
  ];
}

// The same box as a page of its own, for somebody who has not started yet.
export function bringPage() {
  return h('div', { class: 'narrow' },
    h('a', { class: 'button back', href: '#/' }, '← Back to today'),
    h('h1', {}, 'Bring in what you have solved'),
    h('section', { class: 'card' }, bringBox(() => { location.hash = '#/'; })),
    h('p', { class: 'said' }, 'You can also ', h('a', { href: '#/problems' }, 'mark single problems by hand'), '.'));
}
