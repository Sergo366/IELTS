import { SpeakingTimer } from './SpeakingTimer';
import { useState } from 'react';
import { type Entry, type Part, speakingParts } from '../../entities/speaking';

export function Practice({ part, entry }: { part: Part; entry: Entry }) {
  const { duration } = speakingParts[part];
  const title = part === 1 ? speakingParts[part].title : entry.title;
  const isCueCard = part === 2;
  const [blurred, setBlurred] = useState(false);
  const label = blurred ? 'Show cue card' : 'Blur cue card';
  const List = isCueCard ? 'ul' : 'ol';
  const items = 'part1' in entry ? entry.part1 : isCueCard ? entry.prompts : entry.part3;

  return (
    <section id="practice" aria-labelledby={blurred ? undefined : 'heading'} aria-label={blurred ? 'Hidden cue card' : undefined}>
      {isCueCard && (
        <button
          type="button"
          className="practice-control cue-visibility"
          aria-label={label}
          title={label}
          aria-controls="practice-content"
          onClick={() => setBlurred(value => !value)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {blurred ? (
              <path d="M3 9Q12 21 21 9M5 11l-2 3m6 0-1 4m7-4 1 4m3-7 2 3" />
            ) : (
              <>
                <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </>
            )}
          </svg>
        </button>
      )}
      <div id="practice-content" inert={blurred}>
        <p id="heading" className="practice-title">{title}</p>
        <p className="duration">{duration}</p>
        {isCueCard && <h3>You should say</h3>}
        <List>
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </List>
      </div>
      {isCueCard && <SpeakingTimer topicId={entry.id} />}
    </section>
  );
}
