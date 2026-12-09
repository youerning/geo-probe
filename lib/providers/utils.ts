export function isInternalQuery(query: string): boolean {
  const value = query.trim();
  return !value || /^ws_call_id=/i.test(value) || /^call_[a-z0-9]+$/i.test(value);
}

export function toNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

export function firstString(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value;
  }
  return undefined;
}

export function readToolUsage(usage: unknown): number | undefined {
  if (!usage || typeof usage !== "object") return undefined;
  const record = usage as Record<string, unknown>;
  const toolUsage = record.tool_usage;
  if (!toolUsage || typeof toolUsage !== "object") return undefined;
  const tools = toolUsage as Record<string, unknown>;

  const webSearch = tools.web_search;
  if (typeof webSearch === "number") return webSearch;
  if (webSearch && typeof webSearch === "object") {
    const detail = webSearch as Record<string, unknown>;
    if (typeof detail.num_requests === "number") return detail.num_requests;
    if (typeof detail.count === "number") return detail.count;
  }

  const webSearchCall = tools.web_search_call;
  if (typeof webSearchCall === "number") return webSearchCall;
  if (webSearchCall && typeof webSearchCall === "object") {
    const detail = webSearchCall as Record<string, unknown>;
    if (typeof detail.count === "number") return detail.count;
    if (typeof detail.num_requests === "number") return detail.num_requests;
  }

  return undefined;
}
