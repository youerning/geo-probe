# 桌面版：Electron 外壳 + 主进程请求通道

GEO Probe 增加一个可安装的桌面版，定位是网页版的补充分发渠道，不是替代品。核心目标只有一个：让千问、元宝这类不返回浏览器 CORS 头的平台也能直连官方端点，而不要求用户自建代理。

**Decision**

- 用 Electron 打包同一份 Next.js 静态导出（`out/`），渲染层仍是现有的 React 应用。
- 请求不走渲染层 fetch：`lib/providers/http.ts` 把底层请求收口成 `HttpTransport`。网页版用浏览器 fetch；桌面版通过 preload 暴露的 `geoProbeDesktop.httpPost` 走 IPC，由主进程用 Node fetch 发出。
- 渲染层保持 `contextIsolation: true`、`nodeIntegration: false`、`sandbox: true`、`webSecurity: true`；不关闭同源策略，也不启动本地代理端口。
- 静态资源用特权协议 `app://geo-probe/` 加载，由主进程 `protocol.handle` + `net.fetch(file:)` 托管。这里不用 `file://`，因为 Chromium 在 file 源下禁止 `fetch()`，示例数据种子会失败。
- 数据仍然存在 IndexedDB，API Key 仍然存在 localStorage；不引入第二套存储。

**Considered Options**

- Tauri：体积小，但要引入 Rust 工具链，签名与自动更新生态也不如 Electron 成熟；当前收益不足以抵消维护成本。
- `webSecurity: false` 或改写响应头：省事，但把整个渲染进程变成不受同源策略保护的环境，等于用全局安全换一个局部需求。
- 本地 HTTP 代理端口：能复用现有「自定义 API 地址」，但多一个监听端口、端口冲突和本机其他进程滥用的风险，还要处理生命周期。
- 主进程文件 / SQLite 存储：桌面版有机会重做存储，但会把纯静态架构拆成两套数据路径，迁移与备份成本高，收益与「绕过 CORS」无关。

**Consequences**

- 桌面版由主进程负责超时和取消：渲染层生成 requestId，取消通过 IPC 触发主进程的 AbortController。
- 主进程只允许 http/https，并校验 IPC 调用方来源是 `app://geo-probe` 或开发服务器。
- 桌面版 CSP 收紧到 `connect-src 'self'`：网络请求不再来自渲染层。安全头在 `desktop/src/main.ts` 里维护，和 `public/_headers`、`vercel.json`、`docker/nginx.conf` 是不同宿主上的同一套策略。
- 桌面版和网页版是不同的 origin（`app://geo-probe` vs 线上域名），IndexedDB / localStorage 不互通；跨端迁移用设置里的 JSON 导入/导出，API Key 需要重新填。
- 安装包暂不签名、不做自动更新；发版走 GitHub Releases，应用内只做手动检查。
- 新增 `desktop/` 独立 pnpm 项目，不并入根 workspace，避免 Cloudflare / Docker 构建被迫安装 Electron。
