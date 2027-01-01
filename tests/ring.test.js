// The parts of the ring go round exactly once.
import test from 'node:test';
import assert from 'node:assert/strict';
import { angles } from '../public/angles.js';

const whole = (parts) => angles(parts).reduce((sum, p) => sum + p.span, 0);

test('a day has five parts of the same size, from the top', () => {
  const found = angles([1, 2, 3, 4, 5].map(() => ({})));
  assert.equal(found[0].from, 0);
  for (const p of found) assert.ok(Math.abs(p.span - (2 * Math.PI) / 5) < 1e-9);
});

test('chart parts are as large as their counts, and a tiny one stays visible', () => {
  const parts = [{ count: 97 }, { count: 2 }, { count: 1 }];
  const found = angles(parts);
  assert.ok(Math.abs(whole(parts) - 2 * Math.PI) < 1e-9);
  assert.ok(found[1].span >= 0.42 && found[2].span >= 0.42);
  assert.ok(Math.abs(found[1].from - found[0].span) < 1e-9);
  assert.ok(Math.abs(whole([{ count: 7 }]) - 2 * Math.PI) < 1e-9);
});
