import { contextBridge, ipcRenderer } from "electron";
import type { DesktopHttpRequest } from "./ipc";

// sandbox 的 preload 不能 require 其他文件，所以通道名内联在这里。
// 必须与 src/ipc.ts 的 IPC 常量保持一致。
const CHANNELS = {
  http: "geo-probe:http",
  httpAbort: "geo-probe:http-abort",
  info: "geo-probe:info",
  openExternal: "geo-probe:open-external",
  latestRelease: "geo-probe:latest-release",
} as const;

/**
 * 渲染进程唯一的原生能力入口。保持最小暴露面：
 * 网络请求、打开外部链接、版本信息，其余一概不给。
 */
contextBridge.exposeInMainWorld("geoProbeDesktop", {
  httpPost: (request: DesktopHttpRequest) => ipcRenderer.invoke(CHANNELS.http, request),
  httpAbort: (requestId: string) => ipcRenderer.send(CHANNELS.httpAbort, requestId),
  info: () => ipcRenderer.invoke(CHANNELS.info),
  openExternal: (url: string) => ipcRenderer.invoke(CHANNELS.openExternal, url),
  latestRelease: () => ipcRenderer.invoke(CHANNELS.latestRelease),
});
