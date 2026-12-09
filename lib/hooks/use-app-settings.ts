"use client";

import { useLiveQuery } from "dexie-react-hooks";
import { getSetting, setSetting } from "@/lib/db/settings";
import { DEFAULT_SETTINGS, normalizeAppSettings } from "@/lib/config";
import { isProviderId } from "@/lib/providers/registry";
import type { AppSettings } from "@/lib/types";

const SETTINGS_KEY = "app-settings";

export function useAppSettings() {
  const settings = useLiveQuery(async () => {
    const stored = await getSetting<Partial<AppSettings>>(SETTINGS_KEY, {});
    return normalizeAppSettings(stored);
  }, []);

  const save = async (patch: Partial<AppSettings>) => {
    const stored = await getSetting<Partial<AppSettings>>(SETTINGS_KEY, {});
    const current = normalizeAppSettings(stored);
    const provider = isProviderId(patch.provider) ? patch.provider : current.provider;

    const providerModels = {
      ...current.providerModels,
      ...(patch.providerModels ?? {}),
    };
    const providerBaseUrls = {
      ...current.providerBaseUrls,
      ...(patch.providerBaseUrls ?? {}),
    };

    if (typeof patch.defaultModel === "string" && patch.defaultModel.trim()) {
      providerModels[provider] = patch.defaultModel.trim();
    }
    if (typeof patch.customApiBase === "string") {
      providerBaseUrls[provider] = patch.customApiBase.trim();
    }

    await setSetting(
      SETTINGS_KEY,
      normalizeAppSettings({
        ...current,
        ...patch,
        provider,
        providerModels,
        providerBaseUrls,
      }),
    );
  };

  return {
    settings: settings ?? DEFAULT_SETTINGS,
    loading: settings === undefined,
    save,
  };
}
