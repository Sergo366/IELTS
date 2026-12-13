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
