# 多平台 Provider：Anthropic 优先，Responses 兜底

GEO Probe 的探测层抽象为 Provider + Protocol：

- **DeepSeek**：Anthropic Messages，`https://api.deepseek.com/anthropic/v1/messages`，`x-api-key`。
- **豆包**：Anthropic Messages 兼容，`https://ark.cn-beijing.volces.com/api/compatible/v1/messages`，`x-api-key`。
- **千问**：Anthropic Messages 兼容，`https://{workspace}.cn-beijing.maas.aliyuncs.com/apps/anthropic/v1/messages`，`Authorization: Bearer`。
- **元宝**：OpenAI Responses，`https://tokenhub.tencentmaas.com/v1/responses`，`Authorization: Bearer`。

**为什么 Anthropic 优先**：Anthropic 兼容端点的 `web_search_tool_result` 能返回搜索词、结果标题、URL 和位次，直接支撑来源域名、渠道、官网可见度和稳定性分析。Responses 端点在不同平台上经常只返回 `web_search_call.action.sources`（可能只有 URL）或 `output_text.annotations`，信息更少。因此只有元宝（官方暂不支持 Anthropic 格式）必须走 Responses。

**Considered Options**:
- 全部用 Responses：实现更统一，但千问/豆包会丢失标题和完整检索结果。
- 按平台在设置里选协议：灵活，但 UI 和测试复杂度明显增加；当前没有足够收益。
- 每个平台单独写一个 provider：重复代码多，难以保证来源解析一致。

**Consequences**:
- 两个解析器：`anthropic.ts` 和 `responses.ts`。前者支持 `input.query` 和 `input.queries`，跳过 `open_page`；后者支持 `action.sources` 和 `annotations`。
- 元宝的 annotations 没有完整检索结果，记入来源时标记 `kind: "citation"`，并在 UI 显示“回答引用”。它不能和 `Retrieved Source` 直接比较。
- 千问、元宝的接口不返回浏览器 CORS 头，纯静态直连通常失败；应用会给出代理提示，`examples/cloudflare-worker-proxy` 作为配套。
- 非 DeepSeek 平台没有可靠公开单价，费用估算显示“—”，避免用 0 或 DeepSeek 价格误导用户。
- `RunConfig.provider` 记录平台；旧批次没有该字段时按 DeepSeek 处理。
