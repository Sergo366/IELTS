import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { Catalog } from '@sergo366/shared';

function read<T>(name: string): T {
  return JSON.parse(readFileSync(join('../server/data', name + '.json'), 'utf8'));
}

function write(name: string, data: unknown) {
  const file = join('dist-pages/data', name + '.json');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data));
}

const catalog: Catalog = {
  topics: read('part-1-topics-and-questions'),
  cards: read('parts-2-3-cue-cards-and-questions'),
};
write('catalog', catalog);
for (const { vocabularyKey: key } of [...catalog.topics, ...catalog.cards]) {
  if (!/^(part-1|parts-2-3)\/[a-z0-9-]+$/.test(key)) throw new Error('Invalid topic: ' + key);
  const group = key.split('/')[0];
  const patterns = read<object>('grammar/' + group + '-grammar-patterns');
  write('grammar/' + key, { ...patterns, examples: read('grammar/' + key) });
  write('vocabulary/' + key, read('vocabulary/' + key));
}
