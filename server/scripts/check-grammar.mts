import assert from 'node:assert/strict';
import type { Entry, Grammar } from '../../shared/speaking.js';
import { read } from './read-data.mjs';


function checkGroup(group: string, topics: Entry[]) {
  const { bands, patterns } = read<Omit<Grammar, 'examples'>>('grammar/' + group + '-grammar-patterns');
  const levels = Array.from({ length: 9 }, (_, i) => (5 + i / 2).toFixed(1));
  assert.deepEqual(Object.keys(bands).sort(), levels);
  for (const [i, level] of levels.entries()) {
    const names = bands[level].map(id => patterns[id].title);
    assert.equal(names.length, 5);
    assert.equal(new Set(names).size, 5);
    for (const previous of levels.slice(0, i)) {
      const shared = bands[previous].filter(id => names.includes(patterns[id].title));
      assert(shared.length <= 1, `${level} and ${previous} overlap too much`);
    }
  }
  const ids = [...new Set(Object.values(bands).flat())].sort();
  assert.deepEqual(Object.keys(patterns).sort(), ids);
  let count = 0;
  for (const { id, vocabularyKey } of topics) {
    assert(vocabularyKey.startsWith(group + '/'), id);
    const examples = read<Grammar['examples']>('grammar/' + vocabularyKey);
    assert.deepEqual(Object.keys(examples).sort(), ids, id);
    const allExamples = Object.values(examples).flat();
    assert.equal(new Set(allExamples.map(x => x.example)).size, ids.length * 3, id);
    for (const key of ids) {
      const { title, structure } = patterns[key];
      assert.doesNotMatch(structure, /\bsubject\b/i);
      assert.equal(examples[key].length, 3, key);
      assert.equal(new Set(examples[key].map(x => x.translation)).size, 3, key);
      for (const { example, translation } of examples[key]) {
        assert([title, structure, example, translation].every(text => text.trim() && !/[{}]/.test(text)), key);
        assert(!/[а-яіїєґ]/i.test(example) && /[іїєґа-я]/i.test(translation), id);
        assert(/^[A-Z].*[.!?]$/.test(example), example);
        assert(!/\b(\w+) \1\b/i.test(example), example);
        count++;
      }
    }
  }
  console.log({ topics: topics.length, patterns: ids.length, examples: count });
}

checkGroup('part-1', read<Entry[]>('part-1-topics-and-questions'));
checkGroup('parts-2-3', read<Entry[]>('parts-2-3-cue-cards-and-questions'));
