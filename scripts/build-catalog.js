// Writes content/catalog.json: number, title, level, address and tags of every problem on
// the site, taken from an open list and never typed by hand. In it are the problems of
// the plan, those with a study file, and those the catalog holds already.
// Source of the list: github.com/Zanger67/leetcode-question-data, file data/leetcode.json
// Use: node scripts/build-catalog.js <path to leetcode.json>
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
const listPath = process.argv[2];
if (!listPath) {
  console.error('Use: node scripts/build-catalog.js <leetcode.json>');
  process.exit(1);
}

const content = fileURLToPath(new URL('../content/', import.meta.url));
const plan = readJson(content + 'plan.json');
const list = readJson(listPath).data.problemsetQuestionList.questions;
const byNumber = new Map(list.map((q) => [Number(q.frontendQuestionId), q]));
const planned = plan.days.flatMap((d) => d.slots.map(([number]) => number));
const written = readdirSync(content + 'problems').map((file) => Number(file.slice(0, 4)));
const before = existsSync(content + 'catalog.json') ? Object.keys(readJson(content + 'catalog.json')).map(Number) : [];

// The topic a problem is listed under, when the tags alone would put it somewhere odd.
const override = readJson(content + 'topic-override.json');
const byTag = [
  ['trie', 'tries'], ['backtracking', 'backtracking'], ['sliding-window', 'sliding-window'],
  ['heap-priority-queue', 'heap'], ['topological-sort', 'graphs'], ['graph', 'graphs'],
  ['binary-tree', 'trees'], ['tree', 'trees'], ['linked-list', 'linked-list'], ['monotonic-stack', 'stack'],
  ['stack', 'stack'], ['binary-search', 'binary-search'], ['prefix-sum', 'prefix-sum'],
  ['two-pointers', 'two-pointers'], ['dynamic-programming', 'dynamic-programming'], ['math', 'maths-strings'],
  ['string', 'maths-strings'], ['hash-table', 'arrays-hashing'], ['array', 'arrays-hashing'],
];

const catalog = {};
for (const number of [...new Set([...planned, ...written, ...before])].sort((a, b) => a - b)) {
  const q = byNumber.get(number);
  if (!q) throw new Error(`Problem ${number} is not in the open list, so it stays out.`);
  if (q.paidOnly && planned.includes(number)) throw new Error(`Problem ${number} needs a paid account.`);
  const tags = q.topicTags.map((t) => t.slug);
  const topic = override[number] ?? byTag.find(([tag]) => tags.includes(tag))?.[1] ?? 'arrays-hashing';
  catalog[number] = { title: q.title, level: q.difficulty, slug: q.titleSlug, tags, topic };
}
writeFileSync(content + 'catalog.json', JSON.stringify(catalog, null, 1) + '\n');
console.log(`${Object.keys(catalog).length} problems written, ${planned.length} in the plan.`);
