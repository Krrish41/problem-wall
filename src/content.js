// Reads the plan, the catalog and the study files. One file per problem and per lesson.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
const optional = (path) => (existsSync(path) ? readJson(path) : null);

export function openContent(folder) {
  const dayPicture = (day) => join(folder, 'pictures', `day-${String(day).padStart(2, '0')}.js`);
  const problemFile = (number) => join(folder, 'problems', `${String(number).padStart(4, '0')}.json`);
  const lessonFile = (day) => join(folder, 'lessons', `day-${String(day).padStart(2, '0')}.json`);
  // The Java shown on the pages is the very file that scripts/check-java.js compiles.
  const source = (...path) => {
    const file = join(folder, 'java', ...path);
    return existsSync(file) ? readFileSync(file, 'utf8').replaceAll('\r\n', '\n') : null;
  };
  return {
    plan: readJson(join(folder, 'plan.json')),
    catalog: readJson(join(folder, 'catalog.json')),
    problem: (number) => optional(problemFile(number)),
    lesson: (day) => optional(lessonFile(day)),
    java: (number) => source(`p${number}`, 'Solution.java'),
    // Where the problem's picture lies, if it has one.
    problemPicture: (number) => {
      const file = join(folder, 'pictures', `p${String(number).padStart(4, '0')}.js`);
      return existsSync(file) ? file : null;
    },
    // The lesson's own picture, if it has one.
    lessonPicture: (day) => (existsSync(dayPicture(day)) ? dayPicture(day) : null),
    lessonJava: (day, name) => source(`l${String(day).padStart(2, '0')}`, `${name}.java`),
  };
}

