import test from 'node:test';
import assert from 'node:assert/strict';
import { facts } from '../public/facts.js';

const levels = (easy, medium, hard) => [['Easy', easy], ['Medium', medium], ['Hard', hard]].map(([name, solved]) => ({ name, solved, total: 10 }));
const empty = {
  levels: levels(0, 0, 0), help: { alone: 0, hint: 0, after: 0 }, when: null,
  topics: [{ name: 'Trees', solved: 0, total: 4 }],
};
const tick = (level, seconds, result = 'solved') => ({ level, seconds, result });

test('with nothing solved there is no chart at all', () => {
  assert.deepEqual(facts(empty, { attempts: [] }), { levels: null, help: null, minutes: null, when: null, topics: null });
});

test('every round chart adds up to the number in its middle', () => {
  const data = { ...empty, levels: levels(2, 5, 0), help: { alone: 4, hint: 2, after: 1 } };
  const f = facts(data, { attempts: [] });
  assert.equal(f.levels.solved, 7);
  assert.equal(f.levels.parts.reduce((a, p) => a + p.count, 0), 7);
  assert.equal(f.levels.total, 30);
  assert.equal(f.help.ticks, 7);
  assert.equal(f.levels.title, 'Most of what you solved was medium');
  assert.equal(f.help.title, 'You solve most of them alone');
});

test('the title says what the chart shows', () => {
  assert.equal(facts({ ...empty, levels: levels(3, 0, 0) }, { attempts: [] }).levels.title, 'Everything you solved was easy');
  assert.equal(facts({ ...empty, levels: levels(2, 2, 0) }, { attempts: [] }).levels.title, 'You solved as many easy as medium');
  assert.equal(facts({ ...empty, levels: levels(2, 2, 1) }, { attempts: [] }).levels.title, 'You solved as many easy as medium');
});

test('minutes count only solved ticks with a timer, and only levels that have one', () => {
  const log = { attempts: [tick('Easy', 600), tick('Easy', 0), tick('Medium', 1200), tick('Medium', 1800), tick('Hard', 900, 'gave-up')] };
  const f = facts(empty, log).minutes;
  assert.deepEqual(f.parts, [{ name: 'Easy', count: 1, minutes: 10 }, { name: 'Medium', count: 2, minutes: 25 }]);
  assert.equal(f.title, 'A medium problem takes you about 25 min');
});

test('the columns by date name the fullest one, and say so when it is a tie', () => {
  const columns = (...counts) => ({ ...empty, when: { unit: 'month', parts: counts.map((count, i) => ({ full: `month ${i + 1}`, count })) } });
  const title = (...counts) => facts(columns(...counts), { attempts: [] }).when.title;
  assert.equal(title(4, 0, 9), 'Most in month 3');
  assert.equal(title(9, 0, 9), 'As many in month 1 as in month 3');
  assert.equal(title(2, 2, 2), 'No month stands out');
});
