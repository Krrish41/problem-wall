// "Look at an example" shows every mark the calendar has, built by the same rules as a real one.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { openContent } from '../src/content.js';
import { dayMark } from '../src/flow.js';
import { EXAMPLE_TODAY, exampleProgress } from '../src/web/example.js';

const { plan } = openContent(fileURLToPath(new URL('../content/', import.meta.url)));

test('the made-up month has full, half, missed, made-up and rest days, and today is open', () => {
  const progress = exampleProgress(plan);
  const mark = (day) => dayMark(progress, `2027-03-${String(day).padStart(2, '0')}`, EXAMPLE_TODAY);
  assert.equal(mark(1).state, 'full');
  assert.equal(mark(4).state, 'half');
  assert.equal(mark(16).state, 'missed');
  assert.equal(mark(7).state, 'rest');
  assert.equal(mark(8).madeUp, true);
  assert.equal(mark(25).state, 'open');
});
