const MAX_ATTEMPTS = 3;
const ATTEMPT_DURATION_MS = 30 * 60 * 1000;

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

function activeAttemptKey(continuing) {
  return `${attemptsKey(continuing)}-active`;
}

export function loadOrStartActiveAttempt(continuing) {
  const stored = window.sessionStorage.getItem(activeAttemptKey(continuing));
  if (stored) {
    try {
      const attempt = JSON.parse(stored);
      if (Number.isFinite(attempt?.endsAt) && Array.isArray(attempt.answers)
        && attempt.answers.every(answer => typeof answer === 'string')) {
        return attempt;
      }
    } catch {
      // An unreadable draft can be replaced with a fresh attempt.
    }
  }

  const attempt = { endsAt: Date.now() + ATTEMPT_DURATION_MS, answers: [] };
  saveActiveAttempt(continuing, attempt);
  return attempt;
}

export function saveActiveAttempt(continuing, attempt) {
  window.sessionStorage.setItem(activeAttemptKey(continuing), JSON.stringify(attempt));
}

export function clearActiveAttempt(continuing) {
  window.sessionStorage.removeItem(activeAttemptKey(continuing));
}

export function saveSubmittedAnswers(continuing, answers, pending = false) {
  const key = `${attemptsKey(continuing)}-${pending ? 'pending' : 'submitted'}`;
  window.sessionStorage.setItem(key, JSON.stringify(answers));
}

export function getSubmittedAnswers(continuing, pending = false) {
  if (typeof window === 'undefined') return [];
  const key = `${attemptsKey(continuing)}-${pending ? 'pending' : 'submitted'}`;
  try {
    const answers = JSON.parse(window.sessionStorage.getItem(key));
    return Array.isArray(answers) ? answers.filter(answer => typeof answer === 'string') : [];
  } catch {
    return [];
  }
}
