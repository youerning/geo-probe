# Cloudflare Worker 代理示例

GEO Probe 默认是纯静态 + 访客自带 Key（BYOK）。如果你想让公开演示站真实可跑，或者要让千问/元宝绕过浏览器 CORS，可以部署这个代理。

代理按路径转发到不同平台：

| 你在设置里填的地址 | 应用实际请求 | 上游 |
| --- | --- | --- |
| `https://your-proxy.workers.dev` | `/anthropic/v1/messages` | DeepSeek（兼容旧配置） |
| `https://your-proxy.workers.dev/deepseek` | `/deepseek/anthropic/v1/messages` | DeepSeek |
| `https://your-proxy.workers.dev/doubao` | `/doubao/api/compatible/v1/messages` | 豆包 |
| `https://your-proxy.workers.dev/qwen` | `/qwen/apps/anthropic/v1/messages` | 千问 |
| `https://your-proxy.workers.dev/yuanbao` | `/yuanbao/v1/responses` | 元宝 |

## 部署

1. 安装并登录 wrangler：

   ```bash
   pnpm add -g wrangler
   wrangler login
   ```

2. 在本目录按需设置密钥。只代理哪个平台就只设哪个：

   ```bash
   wrangler secret put DEEPSEEK_API_KEY
   wrangler secret put DOUBAO_API_KEY
   wrangler secret put QWEN_API_KEY
   wrangler secret put QWEN_WORKSPACE
   wrangler secret put YUANBAO_API_KEY
   ```

3. （推荐）限制来源域名。取消 `wrangler.toml` 里 `ALLOWED_ORIGIN` 的注释，改成你的站点域名。

4. 部署：

   ```bash
   wrangler deploy
   ```

5. 在 GEO Probe 的「设置 → 平台 → 自定义 API 地址」里填入对应地址，例如千问填：

   ```
   https://geo-probe-proxy.your-name.workers.dev/qwen
   ```

   应用会请求 `{代理地址}/apps/anthropic/v1/messages`。如果代理里已经注入了 Key，应用的 API Key 可以留空；如果 Worker 没配某个平台的 Secret，它会透传你在浏览器里填的 Key。

## 注意

- 这个示例是**开放代理**：任何知道地址的人都能消耗你的余额。公开使用前请加：
  - Cloudflare Access / 登录校验；
  - 基于 IP 或用户的速率限制；
  - 每日额度上限；
  - 只允许自己的站点域名（`ALLOWED_ORIGIN`）。
- 代理只转发请求，不存储回答、来源或 Key。
- 生产环境请把平台 Key 放在 Worker Secret 里，不要写进代码或 `wrangler.toml`。
- 千问的 Workspace 放在 `QWEN_WORKSPACE`，例如 `ws-xxxxxxxx`；如果使用代理，应用里的 Workspace 可以留空。
