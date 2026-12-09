import { postProviderJson } from "./http";
import { buildAnthropicTools, resolveEndpoint } from "./registry";
import type { ProbeResult, ProviderConfig, ProviderDefinition } from "./types";
import { isInternalQuery, toNumber } from "./utils";

const DEFAULT_SYSTEM_PROMPT =
  "你是一个乐于助人的助手。请直接回答用户问题，不要描述你的搜索或思考过程。";

type AnthropicBlock = {
  type?: string;
  text?: string;
  id?: string;
  name?: string;
  input?: {
    action?: string;
    query?: string;
    queries?: string[];
    url?: string;
  };
  tool_use_id?: string;
  content?: unknown;
};

type AnthropicUsage = {
  input_tokens?: number;
  output_tokens?: number;
  cache_read_input_tokens?: number;
  prompt_tokens_details?: { cached_tokens?: number };
  server_tool_use?: { web_search_requests?: number };
  x_tools?: { web_search?: { count?: number } };
};

type AnthropicResponse = {
  id?: string;
  model?: string;
  stop_reason?: string | null;
  content?: AnthropicBlock[];
  usage?: AnthropicUsage;
  error?: { message?: string; type?: string };
};

export async function runAnthropicProbe(params: {
  provider: ProviderDefinition;
  prompt: string;
  config: ProviderConfig;
  signal?: AbortSignal;
}): Promise<ProbeResult> {
  const { provider, prompt, config, signal } = params;
  const endpoint = resolveEndpoint(provider.id, {
    baseUrl: config.baseUrl,
    workspace: config.workspace,
  });

  const body = {
    model: config.model,
    max_tokens: config.maxTokens || 3000,
    system: config.systemPrompt || DEFAULT_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: [{ type: "text", text: prompt }],
      },
    ],
    tools: buildAnthropicTools(config.maxUses || 5),
    ...(typeof config.temperature === "number" ? { temperature: config.temperature } : {}),
  };

  const data = await postProviderJson({
    provider,
    endpoint,
    apiKey: config.apiKey,
    body,
    signal,
  });

  return parseAnthropicResponse(data, { provider, model: config.model });
}

export function parseAnthropicResponse(
  data: unknown,
  ctx: { provider: ProviderDefinition; model: string },
): ProbeResult {
  const response = (data ?? {}) as AnthropicResponse;
  const blocks = Array.isArray(response.content) ? response.content : [];

  const answer = blocks
    .filter((block) => block.type === "text" && typeof block.text === "string")
    .map((block) => block.text as string)
    .join("")
    .trim();

  const queryMap = new Map<string, { query: string; queries: string[] }>();
  const queryErrors = new Map<string, string>();

  for (const block of blocks) {
    if (block.type !== "server_tool_use" || !block.id) continue;
    const input = block.input;
    if (!input) continue;
    if (input.action && input.action !== "search") continue;

    const queries = Array.isArray(input.queries)
      ? input.queries.filter((query): query is string => typeof query === "string" && !!query.trim())
      : [];
    const single = typeof input.query === "string" ? input.query.trim() : "";
    if (!single && !queries.length) continue;

    const list = queries.length ? queries : [single];
    queryMap.set(block.id, {
      query: list.join("；"),
      queries: list,
    });
  }

  const rawSources: ProbeResult["sources"] = [];
  const resultCounts = new Map<string, number>();

  for (const block of blocks) {
    if (block.type !== "web_search_tool_result" || !block.tool_use_id) continue;

    if (!Array.isArray(block.content)) {
      if (block.content && typeof block.content === "object") {
        const content = block.content as { error_code?: string; type?: string };
        queryErrors.set(
          block.tool_use_id,
          content.error_code || content.type || "web_search_failed",
        );
      }
      continue;
    }

    const query = queryMap.get(block.tool_use_id);
    if (!query) continue;

    let rank = 0;
    for (const item of block.content as Array<{
      type?: string;
      title?: string;
      url?: string;
      page_age?: string | null;
      snippet?: string;
      site_name?: string;
    }>) {
      if (item?.type !== "web_search_result" || !item.url) continue;
      rank += 1;
      rawSources.push({
        queryId: block.tool_use_id,
        query: query.query,
        rank,
        title: item.title || "",
        url: item.url,
        pageAge: item.page_age ?? null,
        snippet: item.snippet,
        siteName: item.site_name,
        kind: "retrieved",
      });
    }

    resultCounts.set(block.tool_use_id, rank);
  }

  const queries = Array.from(queryMap.entries()).map(([id, query], index) => ({
    id,
    query: isInternalQuery(query.query) ? "内部检索" : query.query,
    order: index + 1,
    resultCount: resultCounts.get(id) ?? 0,
    error: queryErrors.get(id),
  }));

  const usage: ProbeResult["usage"] = {
    inputTokens: toNumber(response.usage?.input_tokens),
    outputTokens: toNumber(response.usage?.output_tokens),
    cacheReadTokens:
      toNumber(response.usage?.cache_read_input_tokens) ||
      toNumber(response.usage?.prompt_tokens_details?.cached_tokens),
    webSearchRequests:
      toNumber(response.usage?.server_tool_use?.web_search_requests) ||
      toNumber(response.usage?.x_tools?.web_search?.count) ||
      queries.length,
  };

  return {
    answer,
    queries,
    sources: rawSources,
    usage,
    requestId: response.id,
    stopReason: response.stop_reason ?? null,
    model: response.model || ctx.model,
  };
}
