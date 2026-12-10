/**
 * 主进程与渲染进程之间的 IPC 契约。
 * 渲染进程那一半见 `lib/desktop/bridge.ts`，两边必须保持一致。
 */

export const IPC = {
  http: "geo-probe:http",
  httpAbort: "geo-probe:http-abort",
  info: "geo-probe:info",
  openExternal: "geo-probe:open-external",
  latestRelease: "geo-probe:latest-release",
} as const;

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

export type DesktopInfo = {
  version: string;
  platform: string;
  electron: string;
  chrome: string;
};

export type DesktopRelease = {
  tag: string;
  url: string;
};
