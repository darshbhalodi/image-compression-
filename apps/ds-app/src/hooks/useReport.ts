import { useCallback } from 'react';

// Usage analytics are switched off in DS Compression: nothing about the
// photos or the app is sent anywhere. Callers keep using report() so a
// self-hosted analytics option can be added here later if wanted.
export const useReport = () => {
  const r = useCallback((_event: string, _payload?: Record<string, any>) => {}, []);
  return r;
};
