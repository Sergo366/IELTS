import { Injectable, NotFoundException } from '@nestjs/common';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Catalog, Grammar, Vocabulary } from '../../shared/speaking';

const root = join(__dirname, '../data');

function readIndex<T>(name: string): T {
  return JSON.parse(readFileSync(join(root, name + '.json'), 'utf8'));
}

@Injectable()
export class SpeakingService {
  readonly catalog: Catalog = {
    topics: readIndex('part-1-topics-and-questions'),
    cards: readIndex('parts-2-3-cue-cards-and-questions'),
  };

  private readonly keys = new Map(
    [...this.catalog.topics, ...this.catalog.cards].map(({ vocabularyKey }) =>
      [vocabularyKey, vocabularyKey] as const),
  );

  private readonly patterns = {
    'part-1': readIndex<Omit<Grammar, 'examples'>>('grammar/part-1-grammar-patterns'),
    'parts-2-3': readIndex<Omit<Grammar, 'examples'>>('grammar/parts-2-3-grammar-patterns'),
  };

  async material(kind: string, group: string, slug: string): Promise<Grammar | Vocabulary> {
    if (group !== 'part-1' && group !== 'parts-2-3') throw new NotFoundException();
    if (kind !== 'grammar' && kind !== 'vocabulary') throw new NotFoundException();
    const key = this.keys.get(group + '/' + slug);
    if (!key) throw new NotFoundException();

    const data = JSON.parse(await readFile(join(root, kind, key + '.json'), 'utf8'));
    return kind === 'grammar' ? { ...this.patterns[group], examples: data } : data;
  }
}
