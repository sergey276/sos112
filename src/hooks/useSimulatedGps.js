import { useCallback, useEffect, useState } from 'react';

// Pevné súradnice (centrum Košíc) – prototyp nečíta skutočnú polohu zariadenia.
const SIMULATED_COORDS = { lat: '48.7210N', lon: '21.2570E' };
const LOOKUP_DELAY_MS = 900;

/**
 * Simuluje zisťovanie polohy.
 * status: 'loading' | 'success' | 'error'
 */
export function useSimulatedGps(shouldFail) {
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setStatus('loading');
    const timer = setTimeout(() => {
      setStatus(shouldFail ? 'error' : 'success');
    }, LOOKUP_DELAY_MS);
    return () => clearTimeout(timer);
  }, [shouldFail, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return {
    status,
    coords: status === 'success' ? SIMULATED_COORDS : null,
    retry,
  };
}
