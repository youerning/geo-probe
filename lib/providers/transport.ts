import { createDesktopTransport, getDesktopBridge } from "@/lib/desktop/bridge";

export type TransportRequest = {
  method: string;
  headers: Record<string, string>;
  body: string;
  signal?: AbortSignal;
  /** 主进程兜底超时；网页版只作为元数据透传。 */
  timeoutMs?: number;
};

export type TransportResponse = {
  ok: boolean;
  status: number;
  text(): Promise<string>;
};

/**
 * Provider 请求的统一出口。网页版直接用浏览器 fetch；桌面版在
 * Electron 主进程里发请求，绕过浏览器 CORS。
 */
export type HttpTransport = (
  url: string,
  init: TransportRequest,
) => Promise<TransportResponse>;

const fetchTransport: HttpTransport = (url, init) => fetch(url, init);

let desktopTransport: HttpTransport | null = null;
let overrideTransport: HttpTransport | null = null;

export function getHttpTransport(): HttpTransport {
  if (overrideTransport) return overrideTransport;

  const bridge = getDesktopBridge();
  if (bridge) {
    desktopTransport ??= createDesktopTransport(bridge);
    return desktopTransport;
  }
  return fetchTransport;
}

/** 仅测试使用；传 null 恢复默认选择（桌面桥或浏览器 fetch）。 */
export function setHttpTransport(transport: HttpTransport | null): void {
  overrideTransport = transport;
}
