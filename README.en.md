English | [简体中文](README.md)

# GEO Probe

**Is your brand mentioned by AI?**

An open-source GEO (Generative Engine Optimization) brand-mention probe. It asks DeepSeek, Doubao, Qwen, and Yuanbao a batch of questions, checks whether your company/product name appears in the answers, and tracks competitor share of voice, retrieved sources, and website visibility.

Fully static · No backend · Data stays in your browser · MIT

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16-black.svg)](https://nextjs.org)
[![DeepSeek](https://img.shields.io/badge/DeepSeek-V4-4f46e5.svg)](https://api-docs.deepseek.com)
[![Docker](https://img.shields.io/badge/docker-youerning%2Fgeo--probe-blue?logo=docker)](https://hub.docker.com/r/youerning/geo-probe)
[![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Live demo](https://geo-probe.youerning.top) · [Quick start](#quick-start) · [Deployment](#deployment) · [简体中文](README.md)

![GEO Probe dashboard](docs/screenshots/dashboard.png)

> The demo site ships a real probe snapshot, so **you can explore the full dashboard without an API key**. Real probing needs your own key.

---

## Why we built this

GEO practitioners spend every day manually opening new chats in DeepSeek, Doubao, and Yuanbao, copying answers, and counting how many times each competitor shows up. That process isn't reproducible, can't be batched, and leaves no source data behind.

GEO Probe turns that into:

1. Configure your brand, aliases, website domain, and competitors.
2. Batch-run 10–20 questions real users would ask, 3 repeats each.
3. Automatically detect whether AI mentioned you, at what position, who else it mentioned, and which pages it retrieved.
4. Store answers, sources, and metrics locally — exportable and comparable.

**It does not promise "optimization results".** It only records what AI currently answers and which sources it used, so optimization has a baseline and evidence.

## Features

- **Batch prompting**: run dozens of probes in one batch instead of creating new chats by hand.
- **Brand + competitor mentions**: company names, abbreviations, product names, English names, and domains can all be aliases; automatically computes mention rate, first-mention rate, average rank, list rank, and share of voice.
- **Retrieved-source analysis**: records each search query, source URL, and position; aggregates by domain and channel with appearance rate, average rank, and channel mix.
- **Website visibility**: whether your own domain appears in retrieved sources, and its best rank.
- **Source stability**: how much the source domains overlap across repeats of the same question. AI search is unstable by nature — don't trust a single run.
- **New / lost sources**: which domains are new or dropped compared to the previous batch.
- **Answer links**: extract URLs explicitly written in the answer and mark whether they appear in retrieved sources.
- **Recommendation list**: parse "which number were you recommended as" from numbered/bulleted answers, plus which untracked companies AI also recommended.
- **Local-first**: projects, prompts, batches, answers, and sources all live in browser IndexedDB; API keys are never exported and never enter the repo.
- **One-step static deploy**: `out/` works on Cloudflare Workers/Pages, Vercel, GitHub Pages, Netlify, or any static server.

![Source analysis](docs/screenshots/run-sources.png)

![Probe detail](docs/screenshots/probe-drawer.png)

## Quick start

Don't want to install Node.js? Use the image:

```bash
docker run -d --name geo-probe -p 8080:80 --restart unless-stopped youerning/geo-probe:latest
```

Open `http://localhost:8080` — the rest is the same. The image is just nginx plus prebuilt static files: no backend, no environment variables, no data volumes. See [Docker (self-hosting)](#docker-self-hosting) for details.

Or run from source. You need Node.js 20+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`:

1. Click "Browse demo data" to explore the full dashboard first;
2. Or "Create your first project" and fill in brand, aliases, website domain, and competitors;
3. Go to "Prompts" and add 10–20 questions;
4. Go to "Settings", pick a provider, and enter that provider's API key; Qwen also needs a Workspace;
5. Go to "Run probe", choose provider, model, and prompts, and start.

The default provider is DeepSeek with model `deepseek-v4-flash`, 3 repeats per prompt, concurrency 2. Before running, it shows the estimated probe count, cost, and duration.

## Supported providers

| Provider | Protocol | Default model | Key / prerequisites | Direct browser access |
| --- | --- | --- | --- | --- |
| **DeepSeek** | Anthropic-compatible | `deepseek-v4-flash` | DeepSeek open-platform API key | ✅ Works |
| **Doubao** | Anthropic-compatible | `doubao-seed-2-1-pro-260915` | Volcano Ark API key; requires "Doubao Search custom edition" and the model enabled | ✅ Works |
| **Qwen** | Anthropic-compatible | `qwen4-max` | Alibaba Cloud Bailian API key + Workspace; model must support `web_search` | ❌ No CORS headers, needs a proxy |
| **Yuanbao** | OpenAI Responses | `hy4` | Tencent Cloud TokenHub API key; requires web search enabled; `hy4-flash` is not supported | ❌ No CORS headers, needs a proxy |

- Keys are stored per provider; switching providers doesn't overwrite them.
- The model dropdown shows suggestions, but you can type any custom model ID the provider supports.
- On a purely static page, Qwen and Yuanbao are usually blocked by browser CORS. You can save the key and try directly first, then configure a "custom API base URL" proxy if it fails. The desktop app has no such limit (see below).
- Yuanbao only returns `url_citation` annotations from the answer, not a full `web_search_tool_result`. This project records those URLs as sources tagged "answer citation", but they are not the complete retrieved set.
- Providers other than DeepSeek lack reliable public pricing, so cost estimates show "—".

## Desktop app (macOS / Windows)

Qwen and Yuanbao don't return browser CORS headers, so the web app needs a proxy. The desktop app sends probes from its main process instead, so all four providers can talk to their official endpoints directly.

- **Download**: `GEO-Probe-<version>-<arch>.dmg`, `-setup.exe`, or the portable `.zip` from GitHub Releases.
- **macOS**: separate arm64 and x64 dmgs. If Gatekeeper blocks the first launch, right-click the app and choose Open, or run `xattr -dr com.apple.quarantine "/Applications/GEO Probe.app"`.
- **Windows**: x64 NSIS installer, or unzip the portable build. On SmartScreen, choose "More info → Run anyway".
- Builds are unsigned and have no silent auto-update. Settings shows the current version and links to Releases for a manual update check.
- Data still lives locally in IndexedDB. Use the JSON export/import in Settings to move data between the web and desktop apps; because the origins differ, API keys must be entered again.
- A custom proxy URL remains available, but is optional.

## Deployment

The app is a Next.js static export with no server-side dependencies.

| Platform | How |
| --- | --- |
| **Docker** | One-liner: `docker run -d -p 8080:80 youerning/geo-probe:latest`. The image is nginx + static files, no env vars, no volumes. See [Docker (self-hosting)](#docker-self-hosting). |
| **Cloudflare Workers** | Connect the repo; Build command `pnpm build`, Deploy command `npx wrangler deploy`; the repo's `wrangler.jsonc` already declares `out/` as static assets. |
| **Cloudflare Pages** | Connect the repo; build command `pnpm build`, output directory `out`, Node 22; then bind a custom domain. `public/_headers` applies automatically. |
| **Vercel** | Import the repo, pick Next.js as the framework, no env vars needed. `vercel.json` already sets security headers. |
| **GitHub Pages** | Repo Settings → Pages → Source: GitHub Actions; manually run the `Deploy to GitHub Pages` workflow (basePath is handled). |
| **Any static server** | Run `pnpm build` and upload `out/`. Map `/xxx` to `/xxx/index.html` (`trailingSlash` is enabled). |

### Docker (self-hosting)

The `youerning/geo-probe` image supports `linux/amd64` and `linux/arm64` and contains only nginx plus the built `out/`:

```bash
docker run -d --name geo-probe \
  -p 8080:80 \
  --restart unless-stopped \
  youerning/geo-probe:latest
```

Or use the repo's [`compose.yaml`](compose.yaml):

```bash
docker compose up -d     # start
docker compose pull      # upgrade
docker compose up -d
```

If Docker Hub is unreachable, use the GHCR mirror: `ghcr.io/youerning/geo-probe:latest`.

To upgrade without compose:

```bash
docker pull youerning/geo-probe:latest
docker rm -f geo-probe
docker run -d --name geo-probe -p 8080:80 --restart unless-stopped youerning/geo-probe:latest
```

Build it yourself:

```bash
docker build -t geo-probe:dev .
docker run --rm -p 8080:80 geo-probe:dev
```

A few behaviors you should know:

- **No API key in the image.** For real probing, open Settings, pick a provider, and enter your own key, or set a self-hosted proxy (see the next section).
- **Data lives in the browser's IndexedDB.** The container is stateless — no volumes, no server-side data to back up. A different browser, device, or cleared site data means different or empty data. Export from the app if you need to keep it.
- **A self-hosted instance's sitemap / canonical still point to the demo site** `geo-probe.youerning.top` (hardcoded in `app/layout.tsx` and `app/sitemap.ts`), and the same goes for `robots.txt`. This is a known limitation and doesn't affect functionality.
- A LAN address like `http://192.168.x.x:8080` works directly; for public deployment, put an HTTPS reverse proxy in front. To serve under a subpath you must build yourself: `docker build --build-arg NEXT_PUBLIC_BASE_PATH=/geo -t geo-probe:dev .`.

### Cloudflare Workers (static assets) in detail

1. Cloudflare Dashboard → Workers & Pages → Create → Workers → Connect to Git;
2. Select `youerning/geo-probe`;
3. Build command: `pnpm build`; Deploy command: `npx wrangler deploy`;
4. Keep the root directory at the repo root; no env vars needed;
5. The repo's `wrangler.jsonc` declares `assets.directory = "./out"`, and `public/_headers` is copied into `out/` during the build;
6. After deployment, bind `geo-probe.youerning.top` under Worker → Settings → Domains & Routes.

> This project is a pure static export. **Do not** run `@opennextjs/cloudflare migrate`, and do not change `output` in `next.config.ts` to `standalone`. Cloudflare's automatic Next.js migration builds for SSR and looks for `.next/standalone/.../pages-manifest.json`, which this project never generates.

### Cloudflare Pages (alternative)

1. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git;
2. Select `youerning/geo-probe`;
3. Framework preset: **Next.js (Static HTML Export)**;
4. Build command: `pnpm build`; Build output directory: `out`;
5. Add env var `NODE_VERSION=22` (optional);
6. After deployment, bind `geo-probe.youerning.top` under Custom domains.

### Hiding the API key (optional proxy)

The default is bring-your-own-key (BYOK). If you want a public demo that can actually run without exposing a key, deploy a minimal Cloudflare Worker proxy:

See [`examples/cloudflare-worker-proxy`](examples/cloudflare-worker-proxy/README.md).

Then set the Worker URL as the custom API base URL in Settings and leave the key empty. **Always add rate limiting/auth to a public proxy**, otherwise anyone who knows the URL can burn your credits.

## How it works

```text
Prompt
  → Provider (DeepSeek / Doubao / Qwen / Yuanbao)
    → Anthropic Messages or OpenAI Responses
      → server-side web_search tool
        → search queries + retrieved sources (title / URL / rank)
  → final answer text
  → brand/competitor alias matching
  → source normalization + domain/channel/ownership classification
  → local IndexedDB
  → dashboard / source analysis / recommendation list / export
```

Key implementation choices:

- **Anthropic first**: DeepSeek, Doubao, and Qwen prefer the Anthropic-compatible endpoint because `web_search_tool_result` provides search queries, titles, URLs, and ranks. Yuanbao only supports Responses, so it degrades to `url_citation` annotations.
- **Responses adapter**: used for Yuanbao, and compatible with the DeepSeek/Doubao/Qwen Responses format; parses `web_search_call.action.sources` and `output_text.annotations`.
- The default provider is DeepSeek with model `deepseek-v4-flash`. DeepSeek's docs say `web_search` only supports `deepseek-v4-pro`, but Flash works in practice on the Anthropic endpoint; you can switch to Pro in Settings.
- **Three distinct concepts**: **Mention (brand named in the answer)**, **Retrieved Source (a page returned by the search tool)**, and **Answer Link (a URL explicitly written in the answer)**. They are not the same thing. Yuanbao's annotations are tagged `citation` and never masquerade as Retrieved Sources.
- Qwen and Yuanbao don't send browser CORS headers, so a pure static deployment needs a self-hosted proxy; see the example in `examples/cloudflare-worker-proxy`.

For the full pipeline, metric formulas, and implementation details, see [`docs/how-it-works.md`](docs/how-it-works.md); for terminology see [`CONTEXT.md`](CONTEXT.md), and for design decisions see [`docs/adr`](docs/adr).

## Metrics

| Metric | Definition |
| --- | --- |
| Mention rate | Probes with a brand Mention ÷ successful probes |
| First-mention rate | Probes where the brand is the first tracked Target mentioned ÷ successful probes |
| Average rank | The brand's position among tracked Targets on first appearance (1 = first) |
| List rank | Recommendation position parsed from numbered/bulleted lists (automatic, informational only) |
| Share of voice (SoV) | Probes mentioning the brand ÷ the sum of probes mentioning all Targets |
| Source appearance rate | The share of probes in which a given domain appears |
| Source stability | Average pairwise Jaccard similarity of source-domain sets across repeats of the same Prompt |
| Website retrieval visibility | Probes whose retrieved sources include the brand's own domain ÷ successful probes |

**"Citation" in this project means a brand mention (Mention), not a web citation.** The source list only means AI retrieved those pages, not that the model cited them sentence by sentence.

## A real baseline

We ran a sample set with our own brand (the one in the demo site):

- Generic query ("recommend a few GEO companies in Shenzhen"): **0% mentioned**
- Brand query ("what GEO services does Yuangouchang offer"): **100% mentioned**
- Own domain in retrieved sources: **0%**
- Overall mention rate: **40%**

This isn't meant to prove "we're good" — it illustrates a common problem: **AI knowing you is not the same as AI recommending you.** Content gaps for generic queries and website crawlability are what GEO has to fix.

## Privacy

- No backend, no telemetry, no third-party analytics scripts.
- API keys are stored only in browser `localStorage` (optionally `sessionStorage` only) and sent directly to the AI provider you choose.
- Projects, prompts, answers, and sources all live in browser IndexedDB.
- The desktop app has no CORS limit, but requests still only go to the AI provider you choose; keys and data are stored in the same places as in the web app.
- Exported JSON/CSV includes full answers and sources and may contain third-party content; **API keys are never exported**.
- If you configure a custom proxy, requests go through it; assess the proxy's trustworthiness yourself.

## Known limitations

- Results are generated live by AI; the same question differs across runs. The default of 3 repeats per prompt exists to show that variance.
- This project is not an official product of DeepSeek / Doubao / Qwen / Yuanbao and has no vendor endorsement.
- Probing uses a neutral system prompt, not each app's internal prompt; results should not be treated as the app's official behavior.
- `web_search` returns retrieved sources, not sentence-level citations; there is no sentence-level citation mapping.
- Source titles/URLs come from each provider's search tool and may be missing, stale, or blocked; this project does not fetch page bodies.
- Recommendation-list parsing is heuristic and only works for numbered/bulleted lists; the full answer is authoritative.
- Provider capabilities and model names change: Doubao needs web search enabled, Qwen needs a Workspace and a `web_search`-capable model, and Yuanbao requires `hy4`, not `hy4-flash`.
- Qwen and Yuanbao don't send browser CORS headers, so direct static access is usually blocked; a custom proxy is the supported path for the web app, while the desktop app connects directly.
- Yuanbao only provides answer-citation annotations, not full retrieval results; source analysis tags them `citation` and they aren't directly comparable to full Retrieved Sources.
- Demo data is a snapshot of real AI answers; prices, plans, and company details in it may come from outdated pages. Always defer to the provider's latest official information.

## Roadmap

- [x] Doubao / Qwen / Yuanbao providers
- [ ] Source summaries / authority enrichment (call `/v1/tools/search`)
- [ ] Source page health checks (404 / redirect)
- [ ] Sentiment and description-accuracy analysis
- [ ] Scheduled runs / trend comparison
- [ ] English UI
- [ ] Finer recommendation-list parsing (tables, nested lists)

## Development

```bash
pnpm dev          # dev server
pnpm build        # static export to out/
pnpm lint         # ESLint
pnpm typecheck    # tsc --noEmit
pnpm test         # Vitest
pnpm demo:generate # regenerate demo data (needs DEEPSEEK_API_KEY in .env)

pnpm desktop:install # install Electron dependencies in desktop/ (separate lockfile)
pnpm desktop:dev     # run pnpm dev in another terminal; Electron loads http://localhost:3000
pnpm desktop:start   # build out/, then load it over app://
pnpm desktop:dist    # package the current platform into desktop/release/
```

Layout:

```text
app/                 Next.js pages (static export)
components/          UI, charts, drawers, forms
lib/analysis/        mention matching, source normalization, metrics
lib/providers/       multi-provider adapters (Anthropic Messages / OpenAI Responses)
lib/desktop/         desktop bridge types and transport adapter (renderer side)
lib/db/              Dexie / IndexedDB
lib/export/          JSON / CSV / Markdown
lib/demo/            demo data seed
desktop/             Electron shell (separate pnpm project, serves out/ over app://)
scripts/             demo data generation
examples/            Cloudflare Worker proxy example
public/demo/         demo data JSON
docs/adr/            architecture decision records
```

Regenerating demo data:

```bash
cp .env.example .env
# add your DEEPSEEK_API_KEY
pnpm demo:generate
```

> Generating demo data makes real DeepSeek calls — about 30 probes and roughly $0.3. Review the answers for personal or sensitive information before committing.

## Contributing

Issues and PRs are welcome. Please read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`CONTEXT.md`](CONTEXT.md) first. For security issues, see [`SECURITY.md`](SECURITY.md).

## License

[MIT](LICENSE) © 2026 youer
