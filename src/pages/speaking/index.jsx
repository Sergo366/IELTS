import { useEffect, useRef } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { sourcePdf, speakingParts } from '../../entities/speaking';
import { TargetBandVocabulary } from '../../features/target-band-vocabulary';
import { speakingPath, speakingRoute } from '../../shared/config/routes';
import { SectionsMenu, TopicMenu } from '../../widgets/speaking-navigation';
import { Practice } from './Practice';

export function SpeakingPage() {
  const { partSlug, id } = useParams();
  const part = Number(/^part-([123])$/.exec(partSlug ?? '')?.[1]);
  const bank = speakingParts[part]?.bank;
  const entry = bank?.find(candidate => candidate.id === id);
  const title = entry?.title ?? (bank ? `Part ${part}` : 'Speaking');
  const main = useRef(null);
  const showVocabulary = part === 1 && Boolean(entry);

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
        <div className={showVocabulary ? 'content speaking-content--vocabulary' : 'content'}>
          <p className="eyebrow">IELTS SPEAKING PRACTICE</p>
          <h1>{title}</h1>
          {entry ? (
            <div className={showVocabulary ? 'speaking-practice-grid' : undefined}>
              <Practice part={part} entry={entry} />
              {showVocabulary && <TargetBandVocabulary topicId={entry.id} />}
            </div>
          ) : <p id="selection-hint">{hint}</p>}
          <footer>
            <a href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking">Official test format ↗</a>
            <a href={sourcePdf}>Sep–Dec 2026 question bank (PDF) ↗</a>
          </footer>
        </div>
      </main>
    </div>
  );
}
