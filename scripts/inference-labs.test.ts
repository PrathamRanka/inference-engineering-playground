import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePrefillDecode, calculateWeightMemoryBytes } from '../lib/inference-labs.ts';

test('FP16 stores two bytes per parameter', () => {
  assert.equal(calculateWeightMemoryBytes(7_000_000_000, 'FP16'), 14_000_000_000);
});

test('INT8 uses half the raw weight memory of FP16', () => {
  assert.equal(calculateWeightMemoryBytes(7_000_000_000, 'INT8'), calculateWeightMemoryBytes(7_000_000_000, 'FP16') / 2);
});

test('INT4 uses one quarter the raw weight memory of FP16', () => {
  assert.equal(calculateWeightMemoryBytes(7_000_000_000, 'INT4'), calculateWeightMemoryBytes(7_000_000_000, 'FP16') / 4);
});

test('prefill work scales with prompt length and batch size', () => {
  const input = { parameters: 1_000_000, promptTokens: 100, outputTokens: 20, batchSize: 1, bytesPerParameter: 2 };
  const base = calculatePrefillDecode(input);
  const doubled = calculatePrefillDecode({ ...input, promptTokens: 200, batchSize: 2 });
  assert.equal(doubled.prefillFlops, base.prefillFlops * 4);
});

test('decode work scales with generated token count', () => {
  const input = { parameters: 1_000_000, promptTokens: 100, outputTokens: 20, batchSize: 1, bytesPerParameter: 2 };
  const base = calculatePrefillDecode(input);
  const doubled = calculatePrefillDecode({ ...input, outputTokens: 40 });
  assert.equal(doubled.decodeFlops, base.decodeFlops * 2);
});

test('prefill weight intensity grows with prompt length', () => {
  const input = { parameters: 1_000_000, promptTokens: 100, outputTokens: 20, batchSize: 1, bytesPerParameter: 2 };
  const base = calculatePrefillDecode(input);
  const longer = calculatePrefillDecode({ ...input, promptTokens: 200 });
  assert.equal(longer.prefillWeightIntensity, base.prefillWeightIntensity * 2);
});
