const MAX_ATTEMPTS = 3;

function attemptsKey(continuing) {
  return `testAttempts-${continuing ? 'continue' : 'entry'}`;
}

export function getRemainingAttempts(continuing, fallback = MAX_ATTEMPTS) {
  if (typeof window === 'undefined') return fallback;
  const stored = window.sessionStorage.getItem(attemptsKey(continuing));
  const attempts = Number(stored ?? fallback);
  return Number.isInteger(attempts) && attempts >= 0 && attempts <= MAX_ATTEMPTS ? attempts : fallback;
}

export function setRemainingAttempts(continuing, attempts) {
  window.sessionStorage.setItem(attemptsKey(continuing), String(attempts));
}
