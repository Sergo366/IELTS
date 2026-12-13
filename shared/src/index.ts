export type Part = 1 | 2 | 3;
interface Topic {
  id: string;
  title: string;
  page: number;
  vocabularyKey: string;
}
export interface Interview extends Topic { part1: string[] }
export interface Card extends Topic { prompts: string[]; part3: string[] }
export type Entry = Interview | Card;
export interface Catalog { topics: Interview[]; cards: Card[] }
interface Example { example: string; translation: string }
export interface Vocabulary {
  entries: (Example & { expression: string; meaning: string })[];
  bands: Record<string, number[]>;
}
export interface Grammar {
  bands: Record<string, string[]>;
  patterns: Record<string, { title: string; structure: string }>;
  examples: Record<string, Example[]>;
}

export const TARGET_BANDS = ['5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0'] as const;
