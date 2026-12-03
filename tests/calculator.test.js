import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateResult } from '../calculator.js';

test('calculates total and percentage', () => {
  const result = calculateResult([80, 70, 90, 60, 100]);
  assert.equal(result.total, 400);
  assert.equal(result.percentage, 80);
});

test('assigns grade A for 90 percent and above', () => {
  assert.equal(calculateResult([90, 90, 90, 90, 90]).grade, 'A');
});

test('assigns grade D and pass at 40 percent', () => {
  const result = calculateResult([40, 40, 40, 40, 40]);
  assert.equal(result.grade, 'D');
  assert.equal(result.status, 'Pass');
});

test('assigns fail below 40 percent', () => {
  assert.equal(calculateResult([30, 30, 30, 30, 30]).status, 'Fail');
});

test('rejects marks outside the 0 to 100 range', () => {
  assert.throws(() => calculateResult([100, 100, 100, 100, 101]), /between 0 and 100/);
});

test('requires exactly five subject marks', () => {
  assert.throws(() => calculateResult([80, 70]), /exactly five subjects/);
});
