import { useState } from 'react';
import { Link } from 'react-router-dom';
import { type Entry, type Part, speakingParts } from '../../entities/speaking';
import { speakingPath, speakingRoute } from '../../shared/config/routes';

interface MenuProps { part?: Part; entry?: Entry }

export function SectionsMenu({ part, entry }: MenuProps) {
  const currentBank = part && speakingParts[part].bank;

  return (
    <aside className="sections">
      <Link className="brand" to={speakingPath}><span aria-hidden="true">I</span> IELTS Studio</Link>
      <nav aria-label="IELTS sections">
        <Link className="section-link" to={speakingPath} aria-current="true">Speaking</Link>
      </nav>
      <nav id="parts" aria-label="Speaking parts">
        {([1, 2, 3] as const).map(number => (
          <Link
            key={number}
            to={speakingRoute(number, speakingParts[number].bank === currentBank ? entry?.id : undefined)}
            aria-current={part === number ? 'page' : undefined}
          >
            Part {number}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export function TopicMenu({ part, bank, entry }: MenuProps & { bank: Entry[]; part: Part }) {
  const [query, setQuery] = useState('');
  const isTopic = part === 1;
  const label = isTopic ? 'Topics' : 'Cue cards';
  const searchLabel = isTopic ? 'Find a topic' : 'Find a cue card';
  const searchTerm = query.trim().toLowerCase();
  const matches = bank.filter(candidate => candidate.title.toLowerCase().includes(searchTerm));

  return (
    <aside id="topic-menu" className="topics" aria-label={label}>
      <h2>{label} ({bank.length})</h2>
      <input
        id="topic-search"
        type="search"
        aria-label={searchLabel}
        placeholder={searchLabel}
        value={query}
        onChange={event => setQuery(event.target.value)}
      />
      {matches.length === 0 && <p id="no-topics" role="status">No matching {label.toLowerCase()}.</p>}
      <nav aria-label={`Speaking ${label.toLowerCase()}`}>
        {matches.map(candidate => (
          <Link
            key={candidate.id}
            to={speakingRoute(part, candidate.id)}
            aria-current={candidate === entry ? 'page' : undefined}
          >
            {candidate.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
