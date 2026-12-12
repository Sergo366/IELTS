import { sourcePdf, speakingParts } from '../../entities/speaking';

export function Practice({ part, entry }) {
  const { title, duration } = speakingParts[part];
  const isCueCard = part === 2;
  const List = isCueCard ? 'ul' : 'ol';
  const items = isCueCard ? entry.prompts : entry[`part${part}`];

  return (
    <section id="practice" aria-labelledby="heading">
      <h2 id="heading">{title}</h2>
      <p className="duration">{duration}</p>
      {isCueCard && <h3>You should say</h3>}
      <List>
        {items.map((item, index) => <li key={index}>{item}</li>)}
      </List>
      <a className="source-link" href={`${sourcePdf}#page=${entry.page}`}>View in the source PDF ↗</a>
    </section>
  );
}
