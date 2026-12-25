import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateKvCacheBytes } from '../lib/kv-cache.ts';

const base = {
  layers: 32,
  batchSize: 1,
  sequenceLength: 8192,
  kvHeads: 8,
  headDim: 128,
  bytesPerElement: 2,
};

test('Llama 3.1 8B example at 8k context and FP16 is 1 GiB', () => {
  assert.equal(calculateKvCacheBytes(base), 1024 ** 3);
});

test('doubling batch size doubles KV cache memory', () => {
  assert.equal(calculateKvCacheBytes({ ...base, batchSize: 2 }), 2 * calculateKvCacheBytes(base));
});

test('FP8 uses half the memory of FP16', () => {
  assert.equal(calculateKvCacheBytes({ ...base, bytesPerElement: 1 }), calculateKvCacheBytes(base) / 2);
});

test('doubling sequence length doubles KV cache memory', () => {
  assert.equal(calculateKvCacheBytes({ ...base, sequenceLength: 16384 }), 2 * calculateKvCacheBytes(base));
});

test('KV cache scales linearly with layer and KV head counts', () => {
  assert.equal(calculateKvCacheBytes({ ...base, layers: 64, kvHeads: 16 }), 4 * calculateKvCacheBytes(base));
});
