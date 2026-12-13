import { useEffect, useState } from 'react';
import { modes, type Mode, readTimer, saveTimer } from './timerSession';
import './timer.css';

const pad = (n: number) => String(n).padStart(2, '0');

export function SpeakingTimer({ topicId }: { topicId: string }) {
  const [saved] = useState(() => readTimer(topicId));
  const [mode, setMode] = useState<Mode>(saved?.mode ?? 'Prepare');
  const [minutes, setMinutes] = useState(saved?.minutes ?? '1');
  const [seconds, setSeconds] = useState(saved?.seconds ?? '30');
  const [deadline, setDeadline] = useState<number | null>(saved?.deadline ?? null);
  const [remaining, setRemaining] = useState<number | null>(() =>
    saved ? Math.max(0, saved.deadline - Date.now()) : null
  );

  const custom = Number(minutes) * 60 + Number(seconds);
  const total = (modes[mode] || custom) * 1000;
  const running = deadline !== null;
  const done = remaining === 0;
  const left = remaining ?? total;
  const display = Math.ceil(left / 1000);
  const action = running ? 'Pause' : done ? 'Restart' : remaining === null ? 'Start' : 'Resume';

  useEffect(() => {
    saveTimer(topicId, deadline === null ? null : { mode, minutes, seconds, deadline });
  }, [topicId, deadline, mode, minutes, seconds]);

  useEffect(() => {
    if (deadline === null) return;
    function tick() {
      const ms = Math.max(0, deadline! - Date.now());
      setRemaining(ms);
      if (!ms) setDeadline(null);
    }
    const timer = window.setInterval(tick, 100);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, [deadline]);

  function reset() {
    setDeadline(null);
    setRemaining(null);
  }

  function toggle() {
    if (running) {
      setRemaining(Math.max(0, deadline - Date.now()));
      setDeadline(null);
    } else {
      const ms = left || total;
      setRemaining(ms);
      setDeadline(Date.now() + ms);
    }
  }

  function field(label: string, value: string, update: (value: string) => void, max: number) {
    return (
      <label>
        <input aria-label={label} inputMode="numeric" value={value} maxLength={2}
          onFocus={event => event.target.select()}
          onBlur={() => update(pad(Number(value)))}
          onChange={event => {
            const next = event.target.value;
            if (/^\d{0,2}$/.test(next) && Number(next) <= max) {
              update(next);
              reset();
            }
          }} />
        {label}
      </label>
    );
  }

  return (
    <section className="speaking-timer" aria-label="Speaking timer" data-urgent={remaining !== null && display <= 10}>
      <div className="timer-dial" role="timer" aria-label="Time remaining">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" />
          <circle cx="50" cy="50" r="46" pathLength="100" strokeDasharray="100"
            strokeDashoffset={total ? 100 * (1 - left / total) : 100} />
        </svg>
        {pad(Math.floor(display / 60))}:{pad(display % 60)}
      </div>
      <div className="timer-options">
        <strong role="status">{done ? 'Time’s up!' : running ? (mode === 'Prepare' ? 'Preparation time' : 'Speaking time') : remaining === null ? 'Set timer' : 'Timer paused'}</strong>
        <div className="timer-modes">
          {(Object.keys(modes) as Mode[]).map(name => (
            <button type="button" key={name} aria-pressed={mode === name}
              onClick={() => { if (mode !== name) { reset(); setMode(name); } }}>
              {name}{modes[name] > 0 && ` · ${modes[name] / 60} min`}
            </button>
          ))}
        </div>
        {mode === 'Custom' && (
          <div className="timer-inputs">
            {field('Minutes', minutes, setMinutes, 99)}
            {field('Seconds', seconds, setSeconds, 59)}
          </div>
        )}
      </div>
      <div className="timer-actions">
        <button type="button" className="practice-control timer-start" onClick={toggle} disabled={!total}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" stroke="none" d={running ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3v18l15-9z'} />
          </svg>
          {action}
        </button>
        <button type="button" className="practice-control" onClick={reset} aria-label="Reset timer" title="Reset timer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 5v6h6M3 11a9 9 0 1 1 2 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
