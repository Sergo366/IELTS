export const speakingPath = '/speaking';

export function speakingRoute(part: number, id?: string) {
  return [speakingPath, id, `part-${part}`].filter(Boolean).join('/');
}

export const languageGuide = { id: 'useful-language', title: 'Speaking useful language' };
