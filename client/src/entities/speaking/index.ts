import type { Catalog, Grammar, Vocabulary } from '../../../../shared/speaking';
export type { Catalog, Entry, Part } from '../../../../shared/speaking';

export const speakingParts = {
  1: { title: 'Introduction and interview', duration: '4–5 minutes', bank: 'topics' },
  2: { duration: '1 minute to prepare · up to 2 minutes to speak', bank: 'cards' },
  3: { duration: '4–5 minutes', bank: 'cards' },
} as const;

export const targetBands = ['5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0'];

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch('/api/speaking' + path, { signal });
  if (!response.ok) throw new Error(`Speaking API: ${response.status}`);
  return response.json();
}

export const loadCatalog = (signal: AbortSignal) => get<Catalog>('', signal);
export const loadTopicVocabulary = (key: string) => get<Vocabulary>('/vocabulary/' + key);
export const loadTopicGrammar = (key: string) => get<Grammar>('/grammar/' + key);
