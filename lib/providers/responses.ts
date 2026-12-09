import { postProviderJson } from "./http";
import { buildResponsesTools, resolveEndpoint } from "./registry";
import type { ProbeResult, ProviderConfig, ProviderDefinition } from "./types";
import { isInternalQuery, readToolUsage, toNumber } from "./utils";

const DEFAULT_SYSTEM_PROMPT =
  "你是一个乐于助人的助手。请直接回答用户问题，不要描述你的搜索或思考过程。";

type ResponsesSource = {
  type?: string;
  url?: string;
  title?: string;
  snippet?: string;
  site_name?: string;
  published_at?: string;
};

type ResponsesAnnotation = {
  type?: string;
  url?: string;
  title?: string;
  site_name?: string;
  publish_time?: string;
  start_index?: number;
  end_index?: number;
};

type ResponsesPart = {
  type?: string;
  text?: string;
  annotations?: ResponsesAnnotation[];
};

type ResponsesAction = {
  type?: string;
  query?: string;
  queries?: string[];
  url?: string;
  sources?: Array<ResponsesSource | string>;
};

type ResponsesItem = {
  type?: string;
  id?: string;
  status?: string;
  action?: ResponsesAction;
  content?: ResponsesPart[];
  text?: string;
};

type ResponsesUsage = {
  input_tokens?: number;
  output_tokens?: number;
  input_tokens_details?: { cached_tokens?: number; cache_write_tokens?: number };
  output_tokens_details?: { reasoning_tokens?: number };
  tool_usage?: unknown;
  server_tool_use?: { tool_search?: number; tool_fetch?: number };
};

type ResponsesResponse = {
  id?: string;
  model?: string;
  status?: string;
  incomplete_details?: { reason?: string | null } | null;
  output?: ResponsesItem[];
  usage?: ResponsesUsage;
  error?: { message?: string; type?: string; code?: string } | null;
};

export async function runResponsesProbe(params: {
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
    max_output_tokens: config.maxTokens || 3000,
    instructions: config.systemPrompt || DEFAULT_SYSTEM_PROMPT,
    input: prompt,
    tools: buildResponsesTools(provider.id),
    ...(typeof config.temperature === "number" ? { temperature: config.temperature } : {}),
    ...(provider.supportsMaxToolCalls
      ? { max_tool_calls: Math.max(1, Math.round(config.maxUses || 5)) }
      : {}),
  };

  const data = await postProviderJson({
    provider,
    endpoint,
    apiKey: config.apiKey,
    body,
    signal,
  });

  return parseResponsesResponse(data, { provider, model: config.model });
}

export function parseResponsesResponse(
  data: unknown,
  ctx: { provider: ProviderDefinition; model: string },
): ProbeResult {
  const response = (data ?? {}) as ResponsesResponse;
  const output = Array.isArray(response.output) ? response.output : [];

  const answerParts: string[] = [];
  const annotations: ResponsesAnnotation[] = [];

  for (const item of output) {
    if (item.type === "message") {
      for (const part of Array.isArray(item.content) ? item.content : []) {
        if (part.type === "output_text" && typeof part.text === "string") {
          answerParts.push(part.text);
        }
        if (Array.isArray(part.annotations)) {
          for (const annotation of part.annotations) {
            if (annotation?.url) annotations.push(annotation);
          }
        }
      }
    } else if (item.type === "output_text" && typeof item.text === "string") {
      answerParts.push(item.text);
    }
  }

  const queries: ProbeResult["queries"] = [];
  const rawSources: ProbeResult["sources"] = [];
  let searchCallCount = 0;

  for (const item of output) {
    if (item.type !== "web_search_call") continue;
    const action = item.action;
    if (!action) continue;
    if (action.type === "open_page") continue;

    const queryList = Array.isArray(action.queries)
      ? action.queries.filter(
          (query): query is string => typeof query === "string" && !!query.trim(),
        )
      : [];
    const single = typeof action.query === "string" ? action.query.trim() : "";
    const list = queryList.length ? queryList : single ? [single] : [];
    if (!list.length) continue;

    searchCallCount += 1;
    const id = item.id || `ws_${searchCallCount}`;
    const queryText = list.join("；");

    let rank = 0;
    const seen = new Set<string>();
    for (const source of Array.isArray(action.sources) ? action.sources : []) {
      const url = typeof source === "string" ? source : source?.url;
      if (!url || seen.has(url)) continue;
      seen.add(url);
      rank += 1;
      rawSources.push({
        queryId: id,
        query: queryText,
        rank,
        title: typeof source === "string" ? "" : source.title || "",
        url,
        pageAge: typeof source === "string" ? null : source.published_at ?? null,
        snippet: typeof source === "string" ? undefined : source.snippet,
        siteName: typeof source === "string" ? undefined : source.site_name,
        kind: "retrieved",
      });
    }

    queries.push({
      id,
      query: isInternalQuery(queryText) ? "内部检索" : queryText,
      order: queries.length + 1,
      resultCount: rank,
    });
  }

  // 元宝 / 豆包 Responses 只返回回答里的 url_citation annotations，没有完整检索结果。
  // 只有在完全没有 action.sources 时才用 annotations 兜底，并标记为 citation。
  if (!rawSources.length && annotations.length) {
    const useSingleQuery = queries.length === 1;
    const citationQueryId = useSingleQuery ? queries[0].id : "answer_citations";
    const citationQueryText = useSingleQuery ? queries[0].query : "回答引用";

    if (!useSingleQuery) {
      queries.push({
        id: citationQueryId,
        query: citationQueryText,
        order: queries.length + 1,
        resultCount: 0,
      });
    }

    const targetQuery = queries[queries.length - 1];
    const seen = new Set<string>();
    let rank = targetQuery.resultCount;

    for (const annotation of annotations) {
      if (!annotation.url || seen.has(annotation.url)) continue;
      seen.add(annotation.url);
      rank += 1;
      rawSources.push({
        queryId: citationQueryId,
        query: citationQueryText,
        rank,
        title: annotation.title || "",
        url: annotation.url,
        pageAge: annotation.publish_time ?? null,
        siteName: annotation.site_name,
        kind: "citation",
      });
    }

    targetQuery.resultCount = rank;
  }

  const usage: ProbeResult["usage"] = {
    inputTokens: toNumber(response.usage?.input_tokens),
    outputTokens: toNumber(response.usage?.output_tokens),
    cacheReadTokens: toNumber(response.usage?.input_tokens_details?.cached_tokens),
    webSearchRequests:
      toNumber(response.usage?.server_tool_use?.tool_search) ||
      readToolUsage(response.usage) ||
      searchCallCount,
  };

  return {
    answer: answerParts.join("").trim(),
    queries,
    sources: rawSources,
    usage,
    requestId: response.id,
    stopReason: response.incomplete_details?.reason ?? response.status ?? null,
    model: response.model || ctx.model,
  };
}
