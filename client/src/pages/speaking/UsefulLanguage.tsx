import cards from './useful-language.json';

export function UsefulLanguage() {
  return (
    <div className="language-guide">
      {cards.map(({ title, groups }) => (
        <article className="language-card" key={title}>
          <h2>{title}</h2>
          {groups.map(group => (
            <div key={group.phrases[0]}>
              {'heading' in group && <h3>{group.heading}</h3>}
              <ul>
                {group.phrases.map(phrase => <li key={phrase}>{phrase}</li>)}
              </ul>
            </div>
          ))}
        </article>
      ))}
    </div>
  );
}
