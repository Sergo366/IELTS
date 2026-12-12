import interview from './grammar/part-1-grammar-patterns.json';
import cueCards from './grammar/parts-2-3-grammar-patterns.json';

const registries = { 'part-1': interview, 'parts-2-3': cueCards };
const topics = import.meta.glob('./grammar/*/*.json', { import: 'default' });

export async function loadTopicGrammar(topicKey) {
  const [group] = topicKey.split('/');
  const examples = await topics[`./grammar/${topicKey}.json`]();
  return { ...registries[group], examples };
}
