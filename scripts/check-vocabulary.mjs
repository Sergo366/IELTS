import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => JSON.parse(readFileSync(new URL(
  `../src/entities/speaking/${name}.json`, import.meta.url
), 'utf8'));
const normalise = text => text.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const topics = [...read('part-1-topics-and-questions'), ...read('parts-2-3-cue-cards-and-questions')];
assert.equal(new Set(topics.map(topic => topic.id)).size, topics.length, 'Duplicate vocabulary ID');
const levels = Array.from({length: 9}, (_, i) => (5 + i / 2).toFixed(1));
let pairs = 0, total = 0, adjacent = 0, differences = 0;
const occurrences = new Map();
assert.equal(new Set(topics.map(topic => topic.vocabularyKey)).size, topics.length, 'Duplicate vocabulary key');
for (const { id, vocabularyKey } of topics) {
  const { entries, bands } = read('vocabulary/' + vocabularyKey);
  const names = entries.map(({ expression }) => normalise(expression));
  assert.equal(new Set(names).size, entries.length, id + ' duplicate expression');
  for (const name of names) occurrences.set(name, (occurrences.get(name) ?? 0) + 1);
  assert.deepEqual(Object.keys(bands).sort(), levels, id);
  assert.equal(new Set(Object.values(bands).flat()).size, entries.length, id + ' unused cards');
  total += entries.length;
  for (const [i, level] of levels.entries()) {
    const ids = bands[level];
    assert.equal(ids.length, 20, id + level);
    assert.equal(new Set(ids).size, 20, id + level);
    for (const index of ids) {
      assert(Number.isInteger(index) && entries[index], id + level);
      const {expression, translation, meaning, example} = entries[index];
      assert([expression, translation, meaning, example].every(x => x?.trim()), id + index);
      assert(/[а-яіїєґ]/i.test(translation) && !/[а-яіїєґ]/i.test(expression + meaning + example), id + index);
    }
    for (const [j, other] of levels.slice(0, i).entries()) {
      const changed = ids.filter(k => !bands[other].includes(k)).length;
      assert(changed >= 14, `${id} ${level} vs ${other}: only ${changed} different cards`);
      pairs++;
      if (j === i - 1) { adjacent++; differences += changed; }
    }
  }
}
console.log({ topics: topics.length, total, pairs, adjacent, averageAdjacentPercent: 5 * differences / adjacent,
  expressionsInMultipleTopics: [...occurrences.values()].filter(count => count > 1).length });
