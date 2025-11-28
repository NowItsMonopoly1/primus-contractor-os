// src/lib/hooks/useAutoRefresh.ts
"use client";

import { useEffect, useState } from "react";

type Options<T> = {
  fetcher: () => Promise<T>;
  intervalMs?: number;
  initial?: T | null;
};

export function useAutoRefresh<T>({ fetcher, intervalMs = 5000, initial = null }: Options<T>) {
  const [data, setData] = useState<T | null>(initial);
  const [loading, setLoading] = useState<boolean>(!initial);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        setLoading(true);
        const next = await fetcher();
        if (!cancelled) {
          setData(next);
          setError(null);
        }
      } catch (e: any) {
        if (!cancelled) setError(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();
    const id = setInterval(run, intervalMs);

    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [fetcher, intervalMs]);

  return { data, loading, error };
}
