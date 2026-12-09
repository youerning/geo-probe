"use client";

import { useCallback, useEffect, useState } from "react";
import { clearApiKey, readApiKey, writeApiKey, type ApiKeyState } from "@/lib/api-key";
import type { ProviderId } from "@/lib/types";

export function useApiKey(providerId: ProviderId = "deepseek") {
  const [state, setState] = useState<ApiKeyState>({
    key: "",
    persist: true,
    source: "none",
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setState(readApiKey(providerId));
    setLoaded(true);
  }, [providerId]);

  const save = useCallback(
    (key: string, persist: boolean) => {
      setState(writeApiKey(providerId, key.trim(), persist));
    },
    [providerId],
  );

  const clear = useCallback(() => {
    clearApiKey(providerId);
    setState({ key: "", persist: true, source: "none" });
  }, [providerId]);

  return { ...state, loaded, save, clear };
}
