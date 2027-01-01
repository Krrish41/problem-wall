// Builds the website into dist/: the pages, the rules and the study files as static files.
// Use: node scripts/build.js
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openContent } from '../src/content.js';

const repo = fileURLToPath(new URL('../', import.meta.url));
const out = repo + 'dist/';
const content = openContent(repo + 'content');

rmSync(out, { recursive: true, force: true });
cpSync(repo + 'public', out, { recursive: true });
// The pages ask backend.js; on the website it is the one that works in the browser.
writeFileSync(out + 'backend.js', "export * from './core/web/backend.js';\n");
for (const file of ['practice.js', 'flow.js', 'views.js', 'frames.js']) cpSync(repo + 'src/' + file, out + 'core/' + file);
cpSync(repo + 'src/web', out + 'core/web', { recursive: true });

const json = (path, data) => writeFileSync(out + 'content/' + path, JSON.stringify(data));
mkdirSync(out + 'content/problem', { recursive: true });
mkdirSync(out + 'content/lesson', { recursive: true });

const problems = readdirSync(repo + 'content/problems').map((file) => Number(file.slice(0, 4)));
for (const number of problems) {
  const picture = content.problemPicture(number);
  json(`problem/${number}.json`, { notes: content.problem(number), java: content.java(number), picture: picture && basename(picture) });
}

const lessons = {};
for (const { day } of content.plan.days) {
  const lesson = content.lesson(day);
  if (!lesson) continue;
  lessons[day] = { title: lesson.title, minutes: lesson.minutes };
  json(`lesson/${day}.json`, {
    ...lesson,
    picture: content.lessonPicture(day) ? `day-${String(day).padStart(2, '0')}.js` : null,
    template: content.lessonJava(day, 'Template'),
    example: { ...lesson.example, java: content.lessonJava(day, 'Example') },
  });
}
json('base.json', { plan: content.plan, catalog: content.catalog, lessons, problems });
if (existsSync(repo + 'content/pictures')) cpSync(repo + 'content/pictures', out + 'content/pictures', { recursive: true });

console.log(`dist/: ${problems.length} problems and ${Object.keys(lessons).length} lessons.`);
