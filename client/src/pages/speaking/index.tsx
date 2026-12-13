import { useEffect, useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { type Catalog, loadCatalog, speakingParts } from '../../entities/speaking';
import { TargetBandGrammar } from '../../features/target-band-grammar';
import { TargetBandVocabulary } from '../../features/target-band-vocabulary';
import { languageGuide, speakingPath, speakingRoute } from '../../shared/config/routes';
import { SectionsMenu, TopicMenu } from '../../widgets/speaking-navigation';
import { Practice } from './Practice';
import { UsefulLanguage } from './UsefulLanguage';
import './styles.css';

export function SpeakingPage() {
  const [catalog, setCatalog] = useState<Catalog>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    loadCatalog(controller.signal).then(setCatalog, () => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, []);
  if (failed) return <p role="alert">Could not load topics. <button onClick={() => location.reload()}>Retry</button></p>;
  if (!catalog) return <p role="status">Loading topics…</p>;
  return <SpeakingContent catalog={catalog} />;
}

function SpeakingContent({ catalog }: { catalog: Catalog }) {
  const { partSlug, id } = useParams();
  const part = ([1, 2, 3] as const).find(n => partSlug === `part-${n}`);
  const bank = part && catalog[speakingParts[part].bank];
  const entry = bank?.find(candidate => candidate.id === id);
  const guide = id === languageGuide.id;
  const partLabel = guide ? languageGuide.title : bank ? `Part ${part}` : 'Speaking';
  const [menuOpen, setMenuOpen] = useState(true);
  const menuLabel = `${menuOpen ? 'Hide' : 'Show'} ${part === 1 ? 'topics' : 'cue cards'}`;
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = bank ? `${guide ? languageGuide.title : entry?.title ?? 'Speaking'} · Part ${part} · IELTS Studio` : 'IELTS Studio · Speaking';
    if (main.current) main.current.scrollTop = 0;
  }, [bank, entry, part, guide]);

  if (partSlug && !bank) return <Navigate to={speakingPath} replace />;
  if (part && id && !entry && !guide) return <Navigate to={speakingRoute(part)} replace />;

  let hint = 'Choose a part to browse the practice questions.';
  if (bank) hint = part === 1 ? 'Choose a topic to see its questions.' : 'Choose a cue card to start.';

  return (
    <div className={bank ? 'app-layout' : 'app-layout app-layout--start'}>
      <SectionsMenu part={part} entry={entry} guide={guide} />
      {part && bank && (
        <div className="topic-panel" data-open={menuOpen}>
          <button
            type="button"
            className="practice-control topic-toggle"
            aria-label={menuLabel}
            title={menuLabel}
            aria-controls="topic-menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(open => !open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m15 6-6 6 6 6" />
            </svg>
          </button>
          <div className="topic-clip" inert={!menuOpen}>
            <TopicMenu key={part === 1 ? 'topics' : 'cards'} part={part} bank={bank} entry={entry} guide={guide} />
          </div>
        </div>
      )}
      <main ref={main}>
        <div className={entry || guide ? 'content speaking-content--vocabulary' : 'content'}>
          <p className="eyebrow">IELTS SPEAKING PRACTICE</p>
          {bank ? (
            <p className="part-label">{partLabel}{part === 1 && entry && ` · ${entry.title}`}</p>
          ) : <h1>{partLabel}</h1>}
          {guide ? <UsefulLanguage /> : part && entry ? (
            <div className="speaking-practice-grid">
              <Practice key={`${part}-${entry.id}`} part={part} entry={entry} />
              <div className="speaking-study-cards">
                <TargetBandVocabulary vocabularyKey={entry.vocabularyKey} />
                <TargetBandGrammar topicKey={entry.vocabularyKey} />
              </div>
            </div>
          ) : <p id="selection-hint">{hint}</p>}
        </div>
      </main>
    </div>
  );
}
