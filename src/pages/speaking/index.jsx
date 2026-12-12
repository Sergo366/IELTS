import { useEffect, useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { speakingParts } from '../../entities/speaking';
import { TargetBandVocabulary } from '../../features/target-band-vocabulary';
import { speakingPath, speakingRoute } from '../../shared/config/routes';
import { SectionsMenu, TopicMenu } from '../../widgets/speaking-navigation';
import { Practice } from './Practice';

export function SpeakingPage() {
  const { partSlug, id } = useParams();
  const part = Number(/^part-([123])$/.exec(partSlug ?? '')?.[1]);
  const bank = speakingParts[part]?.bank;
  const entry = bank?.find(candidate => candidate.id === id);
  const partLabel = bank ? `Part ${part}` : 'Speaking';
  const main = useRef(null);

  useEffect(() => {
    document.title = bank ? `${entry?.title ?? 'Speaking'} · Part ${part} · IELTS Studio` : 'IELTS Studio · Speaking';
    if (main.current) main.current.scrollTop = 0;
  }, [bank, entry, part]);

  if (partSlug && !bank) return <Navigate to={speakingPath} replace />;
  if (id && !entry) return <Navigate to={speakingRoute(part)} replace />;

  let hint = 'Choose a part to browse the practice questions.';
  if (bank) hint = part === 1 ? 'Choose a topic to see its questions.' : 'Choose a cue card to start.';

  return (
    <div className={bank ? 'app-layout' : 'app-layout app-layout--start'}>
      <SectionsMenu part={part} entry={entry} />
      {bank && <TopicMenu key={part === 1 ? 'topics' : 'cards'} part={part} bank={bank} entry={entry} />}
      <main ref={main}>
        <div className={entry ? 'content speaking-content--vocabulary' : 'content'}>
          <p className="eyebrow">IELTS SPEAKING PRACTICE</p>
          {bank ? (
            <p className="part-label">{partLabel}{part === 1 && entry && ` · ${entry.title}`}</p>
          ) : <h1>{partLabel}</h1>}
          {entry ? (
            <div className="speaking-practice-grid">
              <Practice part={part} entry={entry} />
              <TargetBandVocabulary vocabularyKey={entry.vocabularyKey} />
            </div>
          ) : <p id="selection-hint">{hint}</p>}
        </div>
      </main>
    </div>
  );
}
