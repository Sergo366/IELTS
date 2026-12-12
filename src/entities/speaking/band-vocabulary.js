const topicFiles = import.meta.glob('./vocabulary/*/*.json', { import: 'default' });

export const targetBands = ['5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5', '9.0'];

export function loadTopicVocabulary(vocabularyKey) {
  return topicFiles[`./vocabulary/${vocabularyKey}.json`]();
}
