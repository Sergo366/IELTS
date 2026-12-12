import { useEffect, useId, useState } from 'react';
import './styles.css';

const tabSteps = { ArrowLeft: -1, ArrowRight: 1 };

export function BandPractice({ title, intro, load, topicKey, targetBands, children }) {
  const [band, setBand] = useState('6.5');
  const id = useId();
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    load(topicKey).then(
      data => { if (current) setResult({ topicKey, data }); },
      () => { if (current) setResult({ topicKey, error: true }); },
    );
    return () => { current = false; };
  }, [topicKey, attempt, load]);

  const active = result?.topicKey === topicKey ? result : null;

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
    <section className="band-practice" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      <p className="band-practice__intro">{intro}</p>
      <div className="band-practice__tabs" role="tablist" aria-label={`${title} target band`}>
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
          className="band-practice__panel"
          role="tabpanel"
          aria-labelledby={`${id}-tab-${target}`}
          hidden={target !== band}
          tabIndex={0}
        >
          {target === band && !active && <p role="status">Loading {title.toLowerCase()}…</p>}
          {target === band && active?.error && (
            <p role="alert">
              Could not load {title.toLowerCase()}.{' '}
              <button type="button" onClick={() => { setResult(null); setAttempt(value => value + 1); }}>Retry</button>
            </p>
          )}
          {target === band && active?.data && (
            <ul>
              {children(band, active.data)}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
