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
  assert.equal(data.weeks.length, 8);
  assert.equal(sum(data.weeks, 'solved'), solved);
  for (const week of data.weeks) assert.equal(week.levels.Easy + week.levels.Medium + week.levels.Hard, week.solved);
  // A repetition counts in its week again, but the problem only once for its topic and level.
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
