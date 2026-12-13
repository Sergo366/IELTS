export const speakingPath = '/speaking';

export function speakingRoute(part: number, id?: string) {
  return [speakingPath, id, `part-${part}`].filter(Boolean).join('/');
}
