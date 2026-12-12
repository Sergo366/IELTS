import topics from './part-1-topics-and-questions.json';
import cards from './parts-2-3-cue-cards-and-questions.json';

export const speakingParts = {
  1: { title: 'Introduction and interview', duration: '4–5 minutes', bank: topics },
  2: { duration: '1 minute to prepare · up to 2 minutes to speak', bank: cards },
  3: { duration: '4–5 minutes', bank: cards },
};

export { targetBands, loadTopicVocabulary } from './band-vocabulary';
export { loadTopicGrammar } from './grammar';
