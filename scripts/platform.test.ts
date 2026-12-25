import test from 'node:test';
import assert from 'node:assert/strict';
import { allTopics, glossary, equations, conceptEdges, conceptIndex } from '../lib/platform-data.ts';

test('platform data covers all 127 chapter TOC headings', () => {
  assert.equal(allTopics.length, 127);
  assert.equal(new Set(allTopics.map(topic => topic.id)).size, 127);
});

test('glossary contains 208 unique terms', () => {
  assert.equal(glossary.length, 208);
  assert.equal(new Set(glossary.map(item => item.term)).size, 208);
  assert.ok(glossary.every(item => item.term && item.summary));
});

test('equation library has 20 records and every equation links to a known topic', () => {
  assert.equal(equations.length, 20);
  const topicIds = new Set([...allTopics.map(topic => topic.id), '0','1','2','3','4','5','6','7','P']);
  assert.ok(equations.every(item => topicIds.has(item.topic_id)), 'equation topic links must resolve');
  assert.ok(equations.every(item => item.name && item.latex && item.variables_and_units));
});

test('concept graph contains 51 documented relationships', () => {
  assert.equal(conceptEdges.length, 51);
  assert.ok(conceptEdges.every(edge => edge.source && edge.relationship && edge.target));
});

test('concept index is populated and all occurrences resolve', () => {
  assert.ok(conceptIndex.length > 0);
  const topicIds = new Set([...allTopics.map(topic => topic.id), '0','1','2','3','4','5','6','7','P']);
  for (const concept of conceptIndex) {
    assert.ok(concept.id && concept.name);
    for (const occurrence of concept.occurrences) assert.ok(topicIds.has(occurrence.topic), concept.name + ' -> ' + occurrence.topic);
  }
});
