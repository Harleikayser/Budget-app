import { useState, useEffect, useCallback } from 'react';

type ApiStatus = 'idle' | 'loading' | 'success' | 'error';

interface UseApiReturn<T> {
  data: T | null;
  status: ApiStatus;
  error: Error | null;
  refetch: () => void;
}

export function useApi<T,>(apiCall: (...args: any[]) => Promise<T>, ...args: any[]): UseApiReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<ApiStatus>('idle');
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(() => {
    setStatus('loading');
    setData(null);
    setError(null);
    apiCall(...args)
      .then((response) => {
        setData(response);
        setStatus('success');
      })
      .catch((err: Error) => {
        setError(err);
        setStatus('error');
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiCall, ...args]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, status, error, refetch: fetchData };
}
