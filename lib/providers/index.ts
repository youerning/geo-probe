import { runAnthropicProbe } from "./anthropic";
import { ProviderApiError } from "./errors";
import { postProviderJson } from "./http";
import { getProvider, resolveEndpoint } from "./registry";
import { runResponsesProbe } from "./responses";
import type { ProviderConfig, ProviderId, ProbeResult } from "./types";

export * from "./errors";
export * from "./registry";
export * from "./types";

export { runAnthropicProbe, parseAnthropicResponse } from "./anthropic";
export { runResponsesProbe, parseResponsesResponse } from "./responses";
export { postProviderJson } from "./http";

export async function runProbe(params: {
  provider: ProviderId;
  prompt: string;
  config: ProviderConfig;
  signal?: AbortSignal;
}): Promise<ProbeResult> {
  const provider = getProvider(params.provider);

  if (!params.config.apiKey.trim() && !params.config.baseUrl?.trim()) {
    throw new ProviderApiError(
      `请先在设置里填写 ${provider.name} API Key，或配置代理地址。`,
      {
        status: 401,
        retryable: false,
        code: "missing_api_key",
      },
    );
  }

  if (provider.protocol === "anthropic") {
    return runAnthropicProbe({
      provider,
      prompt: params.prompt,
      config: params.config,
      signal: params.signal,
    });
  }

  return runResponsesProbe({
    provider,
    prompt: params.prompt,
    config: params.config,
    signal: params.signal,
  });
}

export async function testProviderKey(params: {
  provider: ProviderId;
  apiKey: string;
  baseUrl?: string;
  workspace?: string;
  model?: string;
}): Promise<{ ok: boolean; latencyMs: number; message: string }> {
  const provider = getProvider(params.provider);
  const startedAt = Date.now();

  if (!params.apiKey.trim() && !params.baseUrl?.trim()) {
    return {
      ok: false,
      latencyMs: 0,
      message: `请填写 ${provider.name} API Key 或代理地址。`,
    };
  }

  let endpoint: string;
  try {
    endpoint = resolveEndpoint(provider.id, {
      baseUrl: params.baseUrl,
      workspace: params.workspace,
    });
  } catch (error) {
    return {
      ok: false,
      latencyMs: 0,
      message: error instanceof Error ? error.message : String(error),
    };
  }

  const model = params.model || provider.defaultModel;
  const body =
    provider.protocol === "anthropic"
      ? {
          model,
          max_tokens: 8,
          messages: [{ role: "user", content: [{ type: "text", text: "ping" }] }],
        }
      : {
          model,
          max_output_tokens: 8,
          input: "ping",
        };

  try {
    await postProviderJson({
      provider,
      endpoint,
      apiKey: params.apiKey,
      body,
      timeoutMs: 30_000,
    });
    const latencyMs = Date.now() - startedAt;
    return {
      ok: true,
      latencyMs,
      message: `连接成功，耗时 ${latencyMs}ms。`,
    };
  } catch (error) {
    return {
      ok: false,
      latencyMs: Date.now() - startedAt,
      message: error instanceof Error ? error.message : String(error),
    };
  }
}
