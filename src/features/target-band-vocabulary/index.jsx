import { useEffect, useId, useState } from 'react';
import { targetBands, loadTopicVocabulary } from '../../entities/speaking';
import './styles.css';

const tabSteps = { ArrowLeft: -1, ArrowRight: 1 };

export function TargetBandVocabulary({ vocabularyKey }) {
  const [band, setBand] = useState('6.5');
  const id = useId();
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    loadTopicVocabulary(vocabularyKey).then(
      data => { if (current) setResult({ vocabularyKey, data }); },
      () => { if (current) setResult({ vocabularyKey, error: true }); },
    );
    return () => { current = false; };
  }, [vocabularyKey, attempt]);

  const active = result?.vocabularyKey === vocabularyKey ? result : null;
  const cards = active?.data?.bands?.[band]?.map(index => active.data.entries[index]) ?? [];

  function handleTabKeys(event, index) {
    const last = targetBands.length - 1;
    let next;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else if (event.key in tabSteps) {
      next = (index + tabSteps[event.key] + targetBands.length) % targetBands.length;
    } else return;

    event.preventDefault();
    setBand(targetBands[next]);
    event.currentTarget.parentElement.children[next].focus();
  }

  return (
    <section className="band-vocabulary" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>Vocabulary</h2>
      <p className="band-vocabulary__intro">Choose a target band and try the expressions in your answers.</p>
      <div className="band-vocabulary__tabs" role="tablist" aria-label="Target band">
        {targetBands.map((target, index) => (
          <button
            key={target}
            id={`${id}-tab-${target}`}
            type="button"
            role="tab"
            aria-label={`Band ${target}`}
            aria-selected={target === band}
            aria-controls={`${id}-panel-${target}`}
            tabIndex={target === band ? 0 : -1}
            onClick={() => setBand(target)}
            onKeyDown={event => handleTabKeys(event, index)}
          >
            {target}
          </button>
        ))}
      </div>
      {targetBands.map(target => (
        <div
          key={target}
          id={`${id}-panel-${target}`}
          className="band-vocabulary__panel"
          role="tabpanel"
          aria-labelledby={`${id}-tab-${target}`}
          hidden={target !== band}
          tabIndex={0}
        >
          {target === band && !active && <p role="status">Loading vocabulary…</p>}
          {target === band && active?.error && (
            <p role="alert">
              Could not load this vocabulary.{' '}
              <button type="button" onClick={() => { setResult(null); setAttempt(value => value + 1); }}>Retry</button>
            </p>
          )}
          {target === band && active?.data && (
            <ul>
              {cards.map(({ expression, meaning, translation, example }) => (
                <li key={`${vocabularyKey}-${expression}`}>
                  <details>
                    <summary>{expression}</summary>
                    <dl className="band-vocabulary__definition">
                      <dt>Meaning</dt>
                      <dd>{meaning}</dd>
                      <dt lang="uk">Українською</dt>
                      <dd lang="uk">{translation}</dd>
                      <dt>Example</dt>
                      <dd>{example}</dd>
                    </dl>
                  </details>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
