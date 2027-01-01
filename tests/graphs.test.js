// The numbers behind Progress and Problems are counted from the ticks.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { openContent } from '../src/content.js';
import { makeViews } from '../src/views.js';
import { EXAMPLE_TODAY, exampleProgress } from '../src/web/example.js';

const { plan, catalog } = openContent(fileURLToPath(new URL('../content/', import.meta.url)));

test('weeks, minutes, topics, levels and kept days add up', () => {
  const progress = exampleProgress(plan);
  const data = makeViews({ plan, catalog, history: [], content: {} }).graphs(progress, EXAMPLE_TODAY);
  const solved = Object.values(progress.problems).flatMap((r) => r.attempts).filter((a) => a.result === 'solved').length;
  const sum = (list, key) => list.reduce((total, item) => total + item[key], 0);
  assert.equal(sum(data.when.parts, 'count'), solved);
  for (const p of data.when.parts) assert.equal(p.levels.Easy + p.levels.Medium + p.levels.Hard, p.count);
  // A repetition counts on its day again, but the problem only once for its topic and level.
  const problems = Object.values(progress.problems).filter((r) => r.attempts.some((a) => a.result === 'solved')).length;
  assert.equal(sum(data.levels, 'solved'), problems);
  assert.equal(sum(data.topics, 'solved'), problems);
  assert.equal(sum(data.levels, 'total'), 150);
  assert.equal(sum(data.topics, 'total'), 150);
});

test('solved before counts once, and what is not in the plan is counted apart', () => {
  const planned = new Set(plan.days.flatMap((d) => d.slots.map(([n]) => n)));
  const outside = Number(Object.keys(catalog).find((n) => !planned.has(Number(n))));
  const known = (number, solved = true) => ({ number, last: '2026-05-01', solved, submissions: 1, ...catalog[number] });
  const history = [known(206), known(21), known(141, false), known(outside)];
  const progress = { days: {}, problems: {}, lessons: {}, before: new Set([206, 21, outside]) };
  const views = makeViews({ plan, catalog, history, content: {} });
  const all = views.problems(progress, EXAMPLE_TODAY);
  const tiles = all.groups.flatMap((g) => g.problems);
  assert.equal(all.total, 150);
  assert.equal(tiles.length, 150);
  assert.equal(all.solved, 2);
  assert.equal(tiles.find((p) => p.number === 206).before, true);
  assert.equal(tiles.find((p) => p.number === 141).state, 'project');
  const data = views.graphs(progress, EXAMPLE_TODAY);
  assert.equal(data.levels.reduce((sum, l) => sum + l.solved, 0), 2);
  assert.equal(data.beyond, 1);
});

test('the columns count ticks and what was brought in, by month, and by week within one month', () => {
  const brought = (number, last, submissions = 1) => ({ number, last, solved: true, submissions, ...catalog[number] });
  const graphs = (history, ticks = {}) => makeViews({ plan, catalog, history, content: {} })
    .graphs({ days: {}, lessons: {}, before: new Set(), problems: ticks }, '2027-01-15').when;
  const tick = (date) => ({ attempts: [{ date, result: 'solved', hints: 0, seconds: 60 }] });

  // 21 is brought in and ticked on the same day: once. A hand mark has no day.
  const months = graphs([brought(206, '2026-11-03'), brought(21, '2027-01-04'), brought(141, '2026-08-01', 0)], { 21: tick('2027-01-04') });
  assert.equal(months.unit, 'month');
  assert.deepEqual(months.parts.map((p) => [p.name, p.sub, p.count]), [['Nov', '2026', 1], ['Dec', '', 0], ['Jan', '2027', 1]]);

  const old = graphs([brought(206, '2025-02-03'), brought(21, '2027-01-04')]);
  assert.equal(old.parts.length, 12);
  assert.deepEqual([old.parts[0].earlier, old.parts[0].count, old.parts[1].name], [true, 1, 'Mar']);

  const weeks = graphs([brought(206, '2026-03-02'), brought(21, '2026-03-16')]);
  assert.equal(weeks.unit, 'week');
  assert.deepEqual(weeks.parts.map((p) => p.count), [1, 0, 1]);

  assert.equal(graphs([brought(206, '2026-03-02'), brought(21, '2026-03-03')]), null);
  assert.equal(graphs([]), null);
});

test('how it was solved: alone, with a hint, or after the solution was opened', () => {
  const attempt = (result, hints) => ({ date: '2027-03-01', result, hints, seconds: 60 });
  const progress = {
    days: {},
    lessons: {},
    before: new Set(),
    problems: {
      206: { attempts: [attempt('solved', 0), attempt('solved', 2)] },
      21: { attempts: [attempt('gave-up', 3), attempt('solved', 0)] },
      141: { attempts: [attempt('not-yet', 1)] },
    },
  };
  const data = makeViews({ plan, catalog, history: [], content: {} }).graphs(progress, EXAMPLE_TODAY);
  assert.deepEqual(data.help, { alone: 1, hint: 1, after: 1 });
});
