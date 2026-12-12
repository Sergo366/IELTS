import { speakingParts } from '../../entities/speaking';

export function Practice({ part, entry }) {
  const { duration } = speakingParts[part];
  const title = part === 1 ? speakingParts[part].title : entry.title;
  const isCueCard = part === 2;
  const List = isCueCard ? 'ul' : 'ol';
  const items = isCueCard ? entry.prompts : entry[`part${part}`];

  return (
    <section id="practice" aria-labelledby="heading">
      <p id="heading" className="practice-title">{title}</p>
      <p className="duration">{duration}</p>
      {isCueCard && <h3>You should say</h3>}
      <List>
        {items.map((item, index) => <li key={index}>{item}</li>)}
      </List>
    </section>
  );
}
