import type { HttpTransport } from "@/lib/providers/transport";

/**
 * 桌面壳（Electron）通过 preload 暴露的桥。字段定义必须与
 * `desktop/src/ipc.ts` 保持一致；这里是渲染进程能看到的那一半。
 */
export type DesktopInfo = {
  version: string;
  platform: string;
  electron: string;
  chrome: string;
};

export type DesktopHttpRequest = {
  requestId: string;
  url: string;
  method: string;
  headers: Record<string, string>;
  body: string;
  timeoutMs: number;
};

export type DesktopHttpResult =
  | { kind: "response"; status: number; ok: boolean; body: string }
  | { kind: "timeout" }
  | { kind: "aborted" }
  | { kind: "error"; message: string };

export type DesktopRelease = {
  tag: string;
  url: string;
};

export type DesktopBridge = {
  httpPost(request: DesktopHttpRequest): Promise<DesktopHttpResult>;
  httpAbort(requestId: string): void;
  info(): Promise<DesktopInfo>;
  openExternal(url: string): Promise<void>;
  latestRelease(): Promise<DesktopRelease | null>;
};

declare global {
  interface Window {
    geoProbeDesktop?: DesktopBridge;
  }
}

export function getDesktopBridge(): DesktopBridge | null {
  if (typeof window === "undefined") return null;
  return window.geoProbeDesktop ?? null;
}

export function isDesktop(): boolean {
  return getDesktopBridge() !== null;
}

/**
 * 把主进程返回的结构化结果翻译成 http.ts 认识的响应或 DOMException，
 * 这样超时、取消、网络错误的文案仍由 http.ts 统一生成。
 */
export function createDesktopTransport(bridge: DesktopBridge): HttpTransport {
  return async (url, init) => {
    const requestId = crypto.randomUUID();
    const abort = () => bridge.httpAbort(requestId);

    if (init.signal?.aborted) {
      throw new DOMException("Aborted", "AbortError");
    }
    init.signal?.addEventListener("abort", abort);

    try {
      const result = await bridge.httpPost({
        requestId,
        url,
        method: init.method,
        headers: init.headers,
        body: init.body,
        timeoutMs: init.timeoutMs ?? 180_000,
      });

      if (result.kind === "timeout") {
        throw new DOMException("Timed out", "TimeoutError");
      }
      if (result.kind === "aborted") {
        throw new DOMException("Aborted", "AbortError");
      }
      if (result.kind === "error") {
        throw new Error(result.message);
      }

      return {
        ok: result.ok,
        status: result.status,
        text: async () => result.body,
      };
    } finally {
      init.signal?.removeEventListener("abort", abort);
    }
  };
}
