const prefix = 'ielts:speaking:part-2:timer:';
const expirations = new Map<string, number>();

export const modes = { Prepare: 60, Speak: 120, Custom: 0 };
export type Mode = keyof typeof modes;
interface TimerState {
  mode: Mode;
  minutes: string;
  seconds: string;
  deadline: number;
}

export function readTimer(id: string): TimerState | null {
  try {
    const value = window.sessionStorage.getItem(prefix + id);
    if (!value) return null;
    const state: TimerState = JSON.parse(value);
    if (Object.hasOwn(modes, state.mode) &&
        /^\d{0,2}$/.test(state.minutes) && /^[0-5]?\d?$/.test(state.seconds) &&
        Number.isSafeInteger(state.deadline) && state.deadline > Date.now() &&
        state.deadline <= Date.now() + 6_000_000) return state;
  } catch {
    // The timer also works when browser storage is disabled.
  }
  return null;
}

// Expire entries even when the user has switched to another topic.
function schedule(id: string, deadline: number) {
  window.clearTimeout(expirations.get(id));
  expirations.set(id, window.setTimeout(() => {
    const active = readTimer(id);
    if (active) schedule(id, active.deadline);
    else saveTimer(id, null);
  }, Math.max(0, deadline - Date.now())));
}

export function saveTimer(id: string, state: TimerState | null) {
  try {
    if (state) {
      window.sessionStorage.setItem(prefix + id, JSON.stringify(state));
      schedule(id, state.deadline);
    } else {
      window.clearTimeout(expirations.get(id));
      expirations.delete(id);
      window.sessionStorage.removeItem(prefix + id);
    }
  } catch {
    // Storage may be unavailable or full.
  }
}

function restoreExpirations() {
  let keys: string[];
  try {
    keys = Object.keys(window.sessionStorage);
  } catch {
    return;
  }
  for (const key of keys) {
    if (!key.startsWith(prefix)) continue;
    const id = key.slice(prefix.length);
    const active = readTimer(id);
    if (active) schedule(id, active.deadline);
    else saveTimer(id, null);
  }
}

restoreExpirations();
