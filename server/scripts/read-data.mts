import { readFileSync } from 'node:fs';

export function read<T>(name: string): T {
  const file = new URL(`../data/${name}.json`, import.meta.url);
  return JSON.parse(readFileSync(file, 'utf8'));
}
