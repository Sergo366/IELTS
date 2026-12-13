import type { Catalog, Grammar, Vocabulary } from '@sergo366/shared';
export type { Catalog, Entry, Part } from '@sergo366/shared';

export const speakingParts = {
  1: { title: 'Introduction and interview', duration: '4–5 minutes', bank: 'topics' },
  2: { duration: '1 minute to prepare · up to 2 minutes to speak', bank: 'cards' },
  3: { duration: '4–5 minutes', bank: 'cards' },
} as const;

export { TARGET_BANDS as targetBands } from '@sergo366/shared';

async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const url = import.meta.env.MODE === 'pages'
    ? import.meta.env.BASE_URL + 'data' + (path || '/catalog') + '.json'
    : '/api/speaking' + path;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Speaking API: ${response.status}`);
  return response.json();
}

export const loadCatalog = (signal: AbortSignal) => get<Catalog>('', signal);
export const loadTopicVocabulary = (key: string) => get<Vocabulary>('/vocabulary/' + key);
export const loadTopicGrammar = (key: string) => get<Grammar>('/grammar/' + key);
