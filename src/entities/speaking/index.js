import topics from './topics.json';
import cards from './cards.json';

export const speakingParts = {
  1: { title: 'Introduction and interview', duration: '4–5 minutes', bank: topics },
  2: { title: 'Individual long turn', duration: '1 minute to prepare · up to 2 minutes to speak', bank: cards },
  3: { title: 'Discussion', duration: '4–5 minutes', bank: cards },
};

export const sourcePdf = 'https://pagodabrian.com/resources/speaking-jokbo-2026-09.pdf';

export { targetBands, loadTopicVocabulary } from './band-vocabulary';
