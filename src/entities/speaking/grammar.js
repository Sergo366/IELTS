import registry from './grammar/part-1-grammar-patterns.json';

const topics = import.meta.glob('./grammar/part-1/*.json', { import: 'default' });

export async function loadTopicGrammar(topicId) {
  const examples = await topics[`./grammar/part-1/${topicId}.json`]();
  return { ...registry, examples };
}
