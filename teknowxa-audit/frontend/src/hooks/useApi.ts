// src/hooks/useApi.ts
import { useState, useEffect, useCallback } from 'react';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useApi<T>(
  apiFunction: (...args: any[]) => Promise<T>,
  immediate: boolean = true
) {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: immediate,
    error: null
  });

  const execute = useCallback(async (...params: any[]) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const result = await apiFunction(...params);
      setState({ data: result, loading: false, error: null });
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Something went wrong';
      setState({ data: null, loading: false, error: errorMessage });
      console.error('API Error:', err);
      return null;
    }
  }, [apiFunction]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [immediate, execute]);

  return { ...state, execute };
}