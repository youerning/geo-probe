import { STORAGE_KEYS } from "@/lib/config";
import { isProviderId } from "@/lib/providers/registry";
import type { ProviderId } from "@/lib/types";

export type ApiKeyState = {
  key: string;
  persist: boolean;
  source: "local" | "session" | "none";
};

function safeGet(storage: Storage | undefined, key: string): string | null {
  try {
    return storage?.getItem(key) ?? null;
  } catch {
    return null;
  }
}

function safeSet(storage: Storage | undefined, key: string, value: string): void {
  try {
    storage?.setItem(key, value);
  } catch {
    // Ignore storage errors (private mode, quota).
  }
}

function safeRemove(storage: Storage | undefined, key: string): void {
  try {
    storage?.removeItem(key);
  } catch {
    // Ignore.
  }
}

function providerKey(provider: ProviderId): string {
  return `${STORAGE_KEYS.apiKey}:${provider}`;
}

function providerSessionKey(provider: ProviderId): string {
  return `${STORAGE_KEYS.sessionApiKey}:${provider}`;
}

function normalizeProvider(provider: string | undefined): ProviderId {
  return isProviderId(provider) ? provider : "deepseek";
}

export function readApiKey(provider: ProviderId = "deepseek"): ApiKeyState {
  if (typeof window === "undefined") {
    return { key: "", persist: true, source: "none" };
  }

  const id = normalizeProvider(provider);
  const local = safeGet(window.localStorage, providerKey(id));
  if (local) return { key: local, persist: true, source: "local" };

  const session = safeGet(window.sessionStorage, providerSessionKey(id));
  if (session) return { key: session, persist: false, source: "session" };

  // 旧版只有一个 DeepSeek Key，首次读取时迁移到 deepseek 命名空间。
  if (id === "deepseek") {
    const legacyLocal = safeGet(window.localStorage, STORAGE_KEYS.apiKey);
    if (legacyLocal) {
      writeApiKey("deepseek", legacyLocal, true);
      return { key: legacyLocal, persist: true, source: "local" };
    }
    const legacySession = safeGet(window.sessionStorage, STORAGE_KEYS.sessionApiKey);
    if (legacySession) {
      writeApiKey("deepseek", legacySession, false);
      return { key: legacySession, persist: false, source: "session" };
    }
  }

  return { key: "", persist: true, source: "none" };
}

export function writeApiKey(
  provider: ProviderId = "deepseek",
  key: string,
  persist: boolean,
): ApiKeyState {
  if (typeof window === "undefined") {
    return { key, persist, source: "none" };
  }

  const id = normalizeProvider(provider);
  safeRemove(window.localStorage, providerKey(id));
  safeRemove(window.sessionStorage, providerSessionKey(id));

  if (key) {
    if (persist) safeSet(window.localStorage, providerKey(id), key);
    else safeSet(window.sessionStorage, providerSessionKey(id), key);
  }

  return {
    key,
    persist,
    source: key ? (persist ? "local" : "session") : "none",
  };
}

export function clearApiKey(provider?: ProviderId): void {
  if (typeof window === "undefined") return;

  if (provider) {
    const id = normalizeProvider(provider);
    safeRemove(window.localStorage, providerKey(id));
    safeRemove(window.sessionStorage, providerSessionKey(id));
    if (id === "deepseek") {
      safeRemove(window.localStorage, STORAGE_KEYS.apiKey);
      safeRemove(window.sessionStorage, STORAGE_KEYS.sessionApiKey);
    }
    return;
  }

  clearAllApiKeys();
}

export function clearAllApiKeys(): void {
  if (typeof window === "undefined") return;

  for (const id of ["deepseek", "doubao", "qwen", "yuanbao"] as const) {
    safeRemove(window.localStorage, providerKey(id));
    safeRemove(window.sessionStorage, providerSessionKey(id));
  }
  safeRemove(window.localStorage, STORAGE_KEYS.apiKey);
  safeRemove(window.sessionStorage, STORAGE_KEYS.sessionApiKey);
}

export function maskApiKey(key: string): string {
  if (!key) return "";
  if (key.length <= 10) return "••••••••";
  return `${key.slice(0, 5)}••••••••${key.slice(-4)}`;
}
