import test from 'node:test';
import assert from 'node:assert/strict';
import { LABS, runLab } from '../lib/interactive-labs.ts';

test('registers all 18 planned labs with unique ids', () => {
  assert.equal(LABS.length, 18);
  assert.equal(new Set(LABS.map(lab => lab.id)).size, 18);
});

test('each lab returns a finite headline and metrics at its defaults', () => {
  for (const lab of LABS) {
    const values = Object.fromEntries(lab.controls.map(control => [control.key, control.initial]));
    const result = runLab(lab.id, values);
    assert.ok(result.headline.length > 0, lab.id);
    assert.ok(result.value.length > 0, lab.id);
    assert.ok(result.metrics.length > 0, lab.id);
    assert.ok(result.metrics.every(metric => metric.label && metric.value), lab.id);
  }
});

test('roofline switches between memory and compute ceilings', () => {
  const memory = runLab('roofline', { intensity: 1, compute: 500, bandwidth: 8 });
  const compute = runLab('roofline', { intensity: 500, compute: 500, bandwidth: 8 });
  assert.equal(memory.headline, 'Memory-bound');
  assert.equal(compute.headline, 'Compute-bound');
});

test('autoscaler rounds replica demand up', () => {
  const result = runLab('autoscaling', { rps: 1000, capacity: 300, target: 70 });
  assert.equal(result.value, '5 GPUs'.replace(' GPUs', ' replicas'));
});

test('prefix cache never reuses more tokens than the prompt contains', () => {
  const result = runLab('prefix-cache', { prompt: 512, shared: 4096, requests: 3 });
  assert.equal(result.value, '512 tokens/request');
});
