// A picture that is stepped through by hand: one drawing, its sentence, back and next.
import { h } from './ui.js';
import { picture } from './picture.js';

export function stepper(frames) {
  let at = 0;
  const stage = h('div', { class: 'stage' });
  const caption = h('p', { class: 'caption', 'aria-live': 'polite' });
  const place = h('output', {});
  const back = h('button', { type: 'button', onclick: () => show(at - 1) }, 'Back');
  const next = h('button', { type: 'button', onclick: () => show(at + 1) }, 'Next step');

  function show(step) {
    at = Math.max(0, Math.min(frames.length - 1, step));
    stage.replaceChildren(picture(frames[at], frames));
    caption.textContent = frames[at].caption;
    place.textContent = `Step ${at + 1} of ${frames.length}`;
    back.disabled = at === 0;
    next.disabled = at === frames.length - 1;
  }

  show(0);
  return {
    parts: [stage, caption, h('div', { class: 'steps-bar' }, back, next, place)],
    // The arrow keys step, too.
    key(event) {
      if (event.key === 'ArrowRight') show(at + 1);
      if (event.key === 'ArrowLeft') show(at - 1);
    },
  };
}
