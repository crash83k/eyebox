import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clamp } from './mod-review-test.js';

test('returns min when value is below min', () => {
  assert.equal(clamp(-5, 0, 10), 0);
});

test('returns max when value is above max', () => {
  assert.equal(clamp(15, 0, 10), 10);
});

test('returns value when value is inside the range', () => {
  assert.equal(clamp(5, 0, 10), 5);
});

test('returns value when value equals min', () => {
  assert.equal(clamp(0, 0, 10), 0);
});

test('returns value when value equals max', () => {
  assert.equal(clamp(10, 0, 10), 10);
});

test('throws a RangeError when min is greater than max', () => {
  assert.throws(() => clamp(5, 10, 0), RangeError);
});
