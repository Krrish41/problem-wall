// Every day that has a lesson is complete, and what the pages need from each file is there.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { openContent } from '../src/content.js';
import { framesFor } from '../src/frames.js';

const content = openContent(fileURLToPath(new URL('../content/', import.meta.url)));
const written = content.plan.days.filter((d) => content.lesson(d.day));

test('the first three days are written', () => {
  assert.deepEqual(written.slice(0, 3).map((d) => d.day), [1, 2, 3]);
});

test('every day holds five problems, none twice in the plan, all in the catalog', () => {
  const numbers = content.plan.days.flatMap((d) => d.slots.map(([n]) => n));
  assert.equal(new Set(numbers).size, content.plan.days.length * 5);
  for (const n of numbers) assert.ok(content.catalog[n]?.slug, `${n} is not in the catalog`);
});

for (const day of written) {
  test(`day ${day.day} is complete`, () => {
    const lesson = content.lesson(day.day);
    for (const key of ['title', 'minutes', 'spot', 'idea', 'mistakes', 'example', 'say']) {
      assert.ok(lesson[key]?.length || lesson[key] > 0 || lesson[key]?.steps, `lesson: ${key}`);
    }
    assert.ok(lesson.minutes >= 8 && lesson.minutes <= 12, 'a lesson takes 8 to 12 minutes');
    assert.ok(content.lessonJava(day.day, 'Template') && content.lessonJava(day.day, 'Example'), 'lesson Java');
    // A lesson has a picture of its own, or names one of the generators.
    assert.ok(content.lessonPicture(day.day) || framesFor(lesson.animation).length > 2, 'a picture to step through');
    for (const [number] of day.slots) {
      const problem = content.problem(number);
      assert.ok(problem, `${number}: no file`);
      assert.equal(problem.hints.length, 3, `${number}: three hints`);
      for (const key of ['ask', 'why', 'time', 'space']) assert.ok(problem[key]?.length, `${number}: ${key}`);
      assert.match(content.java(number) ?? '', /class \w+/, `${number}: Java`);
    }
  });
}

const files = (name) => {
  const folder = new URL(`../content/${name}/`, import.meta.url);
  return existsSync(folder) ? readdirSync(folder) : [];
};

test('every note beside the code points at exactly one line of it', () => {
  for (const file of files('problems')) {
    const number = Number(file.slice(0, 4));
    const lines = (content.java(number) ?? '').split('\n').map((line) => line.trim());
    for (const { at, note } of content.problem(number).lines ?? []) {
      assert.equal(lines.filter((line) => line === at).length, 1, `${number}: "${at}"`);
      assert.ok(note, `${number}: a note for "${at}"`);
    }
  }
});

test('every picture in content/ gives steps with captions', async () => {
  for (const file of files('pictures')) {
    const frames = (await import(`../content/pictures/${file}`)).default();
    assert.ok(frames.length > 2, `${file}: steps`);
    for (const frame of frames) assert.ok(frame.caption, `${file}: a caption for every step`);
  }
});
