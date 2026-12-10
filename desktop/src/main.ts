import { existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  app,
  BrowserWindow,
  ipcMain,
  Menu,
  nativeTheme,
  net,
  protocol,
  session,
  shell,
  type IpcMainEvent,
  type IpcMainInvokeEvent,
  type MenuItemConstructorOptions,
} from "electron";
import {
  IPC,
  type DesktopHttpRequest,
  type DesktopHttpResult,
  type DesktopInfo,
  type DesktopRelease,
} from "./ipc";

const APP_SCHEME = "app";
const APP_HOST = "geo-probe";
const APP_ORIGIN = `${APP_SCHEME}://${APP_HOST}`;
const GITHUB_REPO = "youerning/geo-probe";
const RELEASES_URL = `https://github.com/${GITHUB_REPO}/releases`;

const MAX_TIMEOUT_MS = 300_000;
const DEFAULT_TIMEOUT_MS = 180_000;

// 只有先注册为特权协议，app:// 才能被当成普通网页源：有 origin、
// 是 secure context，并允许 fetch()（静态导出的示例数据依赖它）。
protocol.registerSchemesAsPrivileged([
  {
    scheme: APP_SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
    },
  },
]);

const isDev = process.argv.includes("--dev");
const devUrl = isDev ? process.env.GEO_PROBE_DEV_URL ?? "http://localhost:3000" : null;

/**
 * 渲染进程不发网络请求：所有 Provider 调用都通过 IPC 交给主进程，
 * 因此这里不需要放开 connect-src。
 */
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".webmanifest": "application/manifest+json",
};

function rendererRoot(): string {
  if (app.isPackaged) {
    return path.join(process.resourcesPath, "renderer");
  }

  const copied = path.resolve(__dirname, "..", "renderer");
  if (existsSync(path.join(copied, "index.html"))) return copied;

  // 开发时允许直接读仓库根目录的 out/，省一次复制。
  return path.resolve(__dirname, "..", "..", "out");
}

function isInside(root: string, target: string): boolean {
  const relative = path.relative(root, target);
  return relative !== "" && !relative.startsWith("..") && !path.isAbsolute(relative);
}

function isInternalUrl(target: string): boolean {
  if (!target) return false;
  if (target === APP_ORIGIN || target.startsWith(`${APP_ORIGIN}/`)) return true;
  if (devUrl && (target === devUrl || target.startsWith(`${devUrl}/`))) return true;
  return false;
}

async function openExternal(target: string): Promise<void> {
  try {
    const url = new URL(target);
    if (url.protocol !== "https:" && url.protocol !== "http:") return;
    await shell.openExternal(url.toString());
  } catch {
    // Ignore malformed or non-web URLs.
  }
}

async function bootstrapProtocol(): Promise<void> {
  const root = rendererRoot();

  protocol.handle(APP_SCHEME, async (request) => {
    const url = new URL(request.url);
    if (url.host !== APP_HOST) {
      return new Response("Not found", { status: 404 });
    }

    const pathname = decodeURIComponent(url.pathname);
    let relative = pathname.replace(/^\/+/, "");
    if (relative === "" || relative.endsWith("/")) {
      relative = `${relative}index.html`;
    } else if (!path.extname(relative)) {
      // trailingSlash 的静态导出：/runs -> /runs/index.html
      relative = `${relative}/index.html`;
    }

    const filePath = path.resolve(root, relative);
    if (!isInside(root, filePath)) {
      return new Response("Forbidden", { status: 403 });
    }

    try {
      const info = await stat(filePath);
      if (!info.isFile()) throw new Error("not a file");
    } catch {
      return new Response("Not found", { status: 404 });
    }

    const fileResponse = await net.fetch(pathToFileURL(filePath).toString());
    const body = await fileResponse.arrayBuffer();
    const headers = new Headers({
      "content-type":
        MIME_TYPES[path.extname(filePath).toLowerCase()] ?? "application/octet-stream",
      "content-security-policy": CONTENT_SECURITY_POLICY,
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
    });

    return new Response(body, { status: fileResponse.status, headers });
  });
}

function isTrustedSender(event: IpcMainInvokeEvent | IpcMainEvent): boolean {
  const senderUrl = event.senderFrame?.url ?? "";
  return isInternalUrl(senderUrl);
}

function clampTimeout(value: unknown): number {
  const numeric = typeof value === "number" && Number.isFinite(value) ? value : NaN;
  if (Number.isNaN(numeric)) return DEFAULT_TIMEOUT_MS;
  return Math.min(MAX_TIMEOUT_MS, Math.max(1_000, Math.round(numeric)));
}

function parseHttpRequest(payload: unknown): DesktopHttpRequest | null {
  if (!payload || typeof payload !== "object") return null;
  const request = payload as Partial<DesktopHttpRequest>;

  if (typeof request.requestId !== "string" || !request.requestId) return null;
  if (typeof request.url !== "string" || typeof request.body !== "string") return null;
  if (!request.headers || typeof request.headers !== "object") return null;

  let parsed: URL;
  try {
    parsed = new URL(request.url);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;

  const headers: Record<string, string> = {};
  for (const [key, value] of Object.entries(request.headers)) {
    if (typeof value === "string") headers[key] = value;
  }

  return {
    requestId: request.requestId,
    url: parsed.toString(),
    method: typeof request.method === "string" ? request.method.toUpperCase() : "POST",
    headers,
    body: request.body,
    timeoutMs: clampTimeout(request.timeoutMs),
  };
}

const inFlight = new Map<string, AbortController>();

function registerIpcHandlers(): void {
  ipcMain.handle(
    IPC.http,
    async (event, payload: unknown): Promise<DesktopHttpResult> => {
      if (!isTrustedSender(event)) {
        return { kind: "error", message: "Blocked request from an untrusted origin." };
      }

      const request = parseHttpRequest(payload);
      if (!request) {
        return { kind: "error", message: "Invalid request payload." };
      }

      const controller = new AbortController();
      inFlight.set(request.requestId, controller);

      const timeout = AbortSignal.timeout(request.timeoutMs);
      const signal = AbortSignal.any([controller.signal, timeout]);

      try {
        const response = await fetch(request.url, {
          method: request.method,
          headers: request.headers,
          body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
          signal,
        });
        const body = await response.text();
        return { kind: "response", status: response.status, ok: response.ok, body };
      } catch (error) {
        if (timeout.aborted && !controller.signal.aborted) {
          return { kind: "timeout" };
        }
        if (controller.signal.aborted) {
          return { kind: "aborted" };
        }
        return {
          kind: "error",
          message: error instanceof Error ? error.message : String(error),
        };
      } finally {
        inFlight.delete(request.requestId);
      }
    },
  );

  ipcMain.on(IPC.httpAbort, (event, requestId: unknown) => {
    if (!isTrustedSender(event)) return;
    if (typeof requestId !== "string") return;
    inFlight.get(requestId)?.abort();
  });

  ipcMain.handle(IPC.info, (event): DesktopInfo | null => {
    if (!isTrustedSender(event)) return null;
    return {
      version: app.getVersion(),
      platform: process.platform,
      electron: process.versions.electron,
      chrome: process.versions.chrome,
    };
  });

  ipcMain.handle(IPC.openExternal, async (event, target: unknown) => {
    if (!isTrustedSender(event)) return;
    if (typeof target === "string") await openExternal(target);
  });

  ipcMain.handle(IPC.latestRelease, async (event): Promise<DesktopRelease | null> => {
    if (!isTrustedSender(event)) return null;

    try {
      const response = await fetch(
        `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`,
        {
          headers: {
            accept: "application/vnd.github+json",
            "user-agent": "geo-probe-desktop",
          },
          signal: AbortSignal.timeout(10_000),
        },
      );
      if (!response.ok) return null;

      const data = (await response.json()) as {
        tag_name?: string;
        html_url?: string;
      };
      if (!data.tag_name) return null;

      return {
        tag: data.tag_name.replace(/^v/i, ""),
        url: data.html_url ?? RELEASES_URL,
      };
    } catch {
      return null;
    }
  });
}

function buildMenu(): void {
  const template: MenuItemConstructorOptions[] = [];

  if (process.platform === "darwin") {
    template.push({ role: "appMenu" });
  }
  template.push({ role: "editMenu" }, { role: "viewMenu" }, { role: "windowMenu" });

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createWindow(): BrowserWindow {
  const window = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 960,
    minHeight: 640,
    show: false,
    title: "GEO Probe",
    backgroundColor: nativeTheme.shouldUseDarkColors ? "#0a0a0a" : "#ffffff",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      spellcheck: false,
    },
  });

  window.once("ready-to-show", () => window.show());

  window.webContents.on("did-fail-load", (_event, code, description, target) => {
    console.error("LOAD_FAILED", code, description, target);
  });
  window.webContents.on("render-process-gone", (_event, details) => {
    console.error("RENDERER_GONE", JSON.stringify(details));
  });

  window.webContents.on("will-navigate", (event, target) => {
    if (isInternalUrl(target)) return;
    event.preventDefault();
    void openExternal(target);
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    if (isInternalUrl(url)) return { action: "allow" };
    void openExternal(url);
    return { action: "deny" };
  });

  window.webContents.on("will-attach-webview", (event) => {
    event.preventDefault();
  });

  const startUrl = devUrl ?? `${APP_ORIGIN}/`;
  void window.loadURL(startUrl);

  return window;
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.setName("GEO Probe");
  app.setAppUserModelId("com.youerning.geo-probe");

  let mainWindow: BrowserWindow | null = null;

  app.on("second-instance", () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });

  app.on("web-contents-created", (_event, contents) => {
    contents.on("will-attach-webview", (event) => event.preventDefault());
  });

  app.whenReady().then(async () => {
    session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => {
      callback(false);
    });

    await bootstrapProtocol();
    registerIpcHandlers();
    buildMenu();

    mainWindow = createWindow();

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length > 0) return;
      mainWindow = createWindow();
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });
}
