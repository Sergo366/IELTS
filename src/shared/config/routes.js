export const speakingPath = '/speaking';

export function speakingRoute(part, id) {
  return [speakingPath, id, `part-${part}`].filter(Boolean).join('/');
}
