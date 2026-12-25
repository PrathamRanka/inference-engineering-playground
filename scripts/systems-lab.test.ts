import test from 'node:test';
import assert from 'node:assert/strict';

function blocksFor(tokens: number, block: number) { return Math.ceil(tokens / block); }
function sharedBlocksSaved(requests: number, prefixTokens: number, block: number) { return Math.max(0, (requests - 1) * Math.floor(prefixTokens / block)); }
function acceptedDraftTokens(probability: number, draftTokens: number) { return probability * draftTokens; }
function queuedRequests(arrivals: number, slots: number) { return Math.max(0, arrivals - slots); }
function rooflineBound(peakTflops: number, bandwidthGBs: number, intensity: number) { return Math.min(peakTflops, bandwidthGBs * intensity / 1000); }

test('paged cache rounds partial blocks up', () => assert.equal(blocksFor(33, 16), 3));
test('prefix sharing saves duplicate prefix blocks', () => assert.equal(sharedBlocksSaved(8, 4096, 16), 1792));
test('speculative acceptance scales with probability and draft length', () => assert.equal(acceptedDraftTokens(0.8, 5), 4));
test('continuous batching queue is zero below available slots', () => assert.equal(queuedRequests(5, 8), 0));
test('continuous batching reports excess arrivals as queued', () => assert.equal(queuedRequests(12, 8), 4));
test('roofline bound cannot exceed compute peak', () => assert.equal(rooflineBound(300, 3000, 200), 300));
test('roofline bound can be memory limited', () => assert.equal(rooflineBound(300, 1000, 100), 100));

test('prefix sharing only reuses complete matching blocks', () => assert.equal(sharedBlocksSaved(4, 31, 16), 3));
