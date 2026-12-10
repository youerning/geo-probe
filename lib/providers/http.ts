import { ProviderApiError } from "./errors";
import { buildHeaders } from "./registry";
import { getHttpTransport, type TransportResponse } from "./transport";
import { isDesktop } from "@/lib/desktop/bridge";
import type { ProviderDefinition } from "./types";

const DEFAULT_TIMEOUT_MS = 180_000;

function parseErrorBody(raw: string): { message: string; code?: string } {
  try {
    const data = JSON.parse(raw) as {
      error?: { message?: string; type?: string; code?: string };
      message?: string;
    };
    return {
      message: data.error?.message || data.message || raw.slice(0, 300),
      code: data.error?.type || data.error?.code,
    };
  } catch {
    return { message: raw.slice(0, 300) };
  }
}

function isAbortOrTimeout(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const name = (error as { name?: string }).name;
  return name === "AbortError" || name === "TimeoutError";
}

function statusMessage(provider: ProviderDefinition, status: number): string {
  if (status === 401) return `${provider.name} API Key 无效或已过期。`;
  if (status === 402) return `${provider.name} 账户余额不足。`;
  if (status === 403) {
    if (provider.id === "doubao") {
      return "请求被拒绝（403）。请检查是否已在火山方舟开通「豆包搜索 custom 版」及对应模型。";
    }
    return `${provider.name} 请求被拒绝（403）。`;
  }
  if (status === 429) return "请求过于频繁（429），请降低并发或稍后重试。";
  if (status >= 500) return `${provider.name} 服务异常（${status}），请稍后重试。`;
  return `${provider.name} 请求失败（${status}）。`;
}

export async function postProviderJson(params: {
  provider: ProviderDefinition;
  endpoint: string;
  apiKey: string;
  body: unknown;
  signal?: AbortSignal;
  timeoutMs?: number;
}): Promise<unknown> {
  const { provider, endpoint, apiKey, body, signal } = params;
  const timeoutMs = params.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const timeout = AbortSignal.timeout(timeoutMs);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;

  let response: TransportResponse;
  try {
    response = await getHttpTransport()(endpoint, {
      method: "POST",
      headers: buildHeaders(provider.id, apiKey),
      body: JSON.stringify(body),
      signal: combined,
      timeoutMs,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    if (isAbortOrTimeout(error)) {
      throw new ProviderApiError(
        `${provider.name} 请求超时（${Math.round(timeoutMs / 1000)} 秒）。`,
        { retryable: true, code: "timeout" },
      );
    }

    const detail = error instanceof Error ? error.message : String(error);
    const corsHint =
      provider.cors === "unsupported" && !isDesktop()
        ? "该平台的接口不允许浏览器直连，请在设置里配置代理地址，或使用桌面版。"
        : "请检查网络，或在设置里配置代理地址。";
    throw new ProviderApiError(`${provider.name} 网络请求失败：${detail}。${corsHint}`, {
      retryable: true,
      code: "network_error",
    });
  }

  const raw = await response.text();

  if (!response.ok) {
    const parsed = parseErrorBody(raw);
    let message = parsed.message || statusMessage(provider, response.status);
    if (provider.id === "doubao" && /web search/i.test(message)) {
      message += " 请先在火山方舟控制台开通「豆包搜索 custom 版」。";
    }
    throw new ProviderApiError(message, {
      status: response.status,
      retryable:
        response.status === 408 || response.status === 429 || response.status >= 500,
      code: parsed.code || `http_${response.status}`,
    });
  }

  try {
    return JSON.parse(raw) as unknown;
  } catch {
    throw new ProviderApiError(`${provider.name} 返回了无法解析的响应。`, {
      retryable: true,
      code: "invalid_json",
    });
  }
}
