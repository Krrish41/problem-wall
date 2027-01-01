// The lesson of the day, with a picture that is stepped through by hand.
import { api, backButton, h, javaCode, trouble } from './ui.js';
import { stepper } from './steps.js';

export async function lessonPage(day) {
  const lesson = await api(`lesson/${day}`);
  const steps = lesson.frames.length ? stepper(lesson.frames) : null;

  const read = lesson.read ? h('p', { class: 'said' }, 'You have read this lesson.') : h('button', {
    type: 'button', class: 'primary',
    onclick: async () => {
      try {
        await api(`lesson/${day}`, {});
        location.hash = '#/';
      } catch (error) {
        trouble(error.message);
      }
    },
  }, 'I have read it');

  return h('div', { class: 'detail lesson', onkeydown: (e) => steps?.key(e) },
    backButton(),
    h('article', {},
      h('h1', {}, lesson.title),
      h('p', { class: 'sum' }, `Day ${day}, ${lesson.minutes} minutes`),
      h('h2', {}, 'How do you recognise it?'),
      h('ul', {}, lesson.spot.map((t) => h('li', {}, t))),
      h('h2', {}, 'What is the idea?'),
      lesson.idea.map((t) => h('p', {}, t)),
      h('h2', {}, 'What does the Java look like?'),
      javaCode(lesson.template),
      h('h2', {}, 'Where do people go wrong?'),
      h('ul', {}, lesson.mistakes.map((t) => h('li', {}, t))),
      h('h2', {}, lesson.example.title),
      h('p', {}, lesson.example.ask),
      h('ol', {}, lesson.example.steps.map((t) => h('li', {}, t))),
      javaCode(lesson.example.java),
      h('h2', {}, 'Say it in an interview'),
      h('p', {}, lesson.say),
      read),
    h('aside', {}, steps ? h('section', { class: 'card walk' }, h('h2', {}, 'Step through it'), steps.parts) : null));
}
