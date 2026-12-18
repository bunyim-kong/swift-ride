"use client";

import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/services/api-client";

type Result<T> = {
  path: string;
  data?: T;
  error?: Error;
};

export function useApi<T>(path: string | null) {
  const [result, setResult] = useState<Result<T>>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    api<T>(path, { signal: controller.signal }).then(
      (data) => setResult({ path, data }),
      (error: Error) => {
        if (!controller.signal.aborted) setResult({ path, error });
      },
    );
    return () => controller.abort();
  }, [path, attempt]);

  const retry = useCallback(() => {
    setResult(undefined);
    setAttempt((value) => value + 1);
  }, []);

  const current = result?.path === path ? result : undefined;
  return {
    data: current?.data,
    error: current?.error,
    loading: Boolean(path && !current),
    unauthorized: current?.error instanceof ApiError && current.error.status === 401,
    retry,
  };
}
