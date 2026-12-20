import { useEffect, useState } from 'react';
import { getRemainingAttempts, setRemainingAttempts } from '../data/testAttempts';

export default function useTestRetry(continuing, fallback, questionsHref) {
  const [attempts, setAttempts] = useState(() => getRemainingAttempts(continuing, fallback));
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function restorePage(event) {
      if (!event.persisted) return;
      setOpen(false);
      setAttempts(getRemainingAttempts(continuing, fallback));
    }
    window.addEventListener('pageshow', restorePage);
    return () => window.removeEventListener('pageshow', restorePage);
  }, [continuing, fallback]);

  function start() {
    const current = getRemainingAttempts(continuing, fallback);
    setAttempts(current);
    if (!current) return;
    setRemainingAttempts(continuing, current);
    window.location.href = questionsHref;
  }

  return { attempts, open, show: () => setOpen(true), close: () => setOpen(false), start };
}
