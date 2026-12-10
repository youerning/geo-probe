import { ProviderConfigError } from "./errors";
import type { ModelOption, ProviderDefinition, ProviderId } from "./types";

export const ANTHROPIC_VERSION = "2023-06-01";

const DEEPSEEK_MODELS: ModelOption[] = [
  {
    value: "deepseek-v4-flash",
    label: "DeepSeek V4 Flash",
    shortLabel: "V4 Flash",
    description: "默认。速度快、成本低，支持联网搜索，适合批量探测。",
    inputPerMillion: 0.3,
    outputPerMillion: 1.2,
    searchPerCall: 0.00075,
    pricingKnown: true,
    provider: "deepseek",
  },
  {
    value: "deepseek-v4-pro",
    label: "DeepSeek V4 Pro",
    shortLabel: "V4 Pro",
    description: "更强推理，成本约为 Flash 的 4 倍。遇到 Flash 搜索异常时可切换。",
    inputPerMillion: 1.32,
    outputPerMillion: 3.96,
    searchPerCall: 0.00075,
    pricingKnown: true,
    provider: "deepseek",
  },
];

const DOUBAO_MODELS: ModelOption[] = [
  {
    value: "doubao-seed-2-1-pro-260915",
    label: "豆包 Seed 2.1 Pro",
    shortLabel: "Seed 2.1 Pro",
    description: "火山方舟 Responses / Anthropic 兼容端点，需开通联网搜索。",
    inputPerMillion: 0,
    outputPerMillion: 0,
    searchPerCall: 0,
    pricingKnown: false,
    provider: "doubao",
  },
];

const QWEN_MODELS: ModelOption[] = [
  {
    value: "qwen4-max",
    label: "千问 Qwen4 Max",
    shortLabel: "Qwen4 Max",
    description: "阿里云百炼，需要 Workspace；是否支持联网搜索取决于模型。",
    inputPerMillion: 0,
    outputPerMillion: 0,
    searchPerCall: 0,
    pricingKnown: false,
    provider: "qwen",
  },
];

const YUANBAO_MODELS: ModelOption[] = [
  {
    value: "hy4",
    label: "腾讯混元 Hy4",
    shortLabel: "Hy4",
    description: "元宝 TokenHub。hy4 支持联网搜索，hy4-flash 不支持。",
    inputPerMillion: 0,
    outputPerMillion: 0,
    searchPerCall: 0,
    pricingKnown: false,
    provider: "yuanbao",
  },
];

export const PROVIDER_DEFINITIONS: Record<ProviderId, ProviderDefinition> = {
  deepseek: {
    id: "deepseek",
    name: "DeepSeek",
    shortName: "DeepSeek",
    protocol: "anthropic",
    auth: "x-api-key",
    cors: "supported",
    defaultModel: "deepseek-v4-flash",
    models: DEEPSEEK_MODELS,
    baseUrl: "https://api.deepseek.com",
    path: "/anthropic/v1/messages",
    docsUrl: "https://api-docs.deepseek.com/zh-cn/guides/web_tools/",
    keyHint: "DeepSeek 开放平台 → API Keys",
    notes: ["DeepSeek 默认内置联网搜索，不需要额外开通。"],
    supportsMaxToolCalls: false,
  },
  doubao: {
    id: "doubao",
    name: "豆包",
    shortName: "豆包",
    protocol: "anthropic",
    auth: "x-api-key",
    cors: "supported",
    defaultModel: "doubao-seed-2-1-pro-260915",
    models: DOUBAO_MODELS,
    baseUrl: "https://ark.cn-beijing.volces.com",
    path: "/api/compatible/v1/messages",
    docsUrl: "https://console.volcengine.com/ark/region:cn-beijing/docs/web-search#enable-component",
    keyHint: "火山方舟控制台 → API Key",
    notes: [
      "需要先在火山方舟开通「豆包搜索 custom 版」和对应模型，否则会报 AccessDenied。",
      "网页版和桌面版都可直连；如果网络失败，请在设置里配置代理地址。",
    ],
    supportsMaxToolCalls: false,
  },
  qwen: {
    id: "qwen",
    name: "千问",
    shortName: "千问",
    protocol: "anthropic",
    auth: "bearer",
    cors: "unsupported",
    defaultModel: "qwen4-max",
    models: QWEN_MODELS,
    baseUrl: ({ workspace }) =>
      workspace?.trim() ? `https://${workspace.trim()}.cn-beijing.maas.aliyuncs.com` : null,
    path: "/apps/anthropic/v1/messages",
    docsUrl: "https://docs.bailian.console.aliyun.com/zh/model-studio/web-search",
    keyHint: "阿里云百炼控制台 → API Key",
    notes: [
      "需要填写 Workspace，或在设置里配置代理地址。",
      "不同模型对联网搜索的支持不同，请确认所选模型支持 web_search。",
      "接口不返回浏览器 CORS 头，网页版直连通常会被拦截；桌面版可直连，也可配置代理。",
    ],
    requiresWorkspace: true,
    supportsMaxToolCalls: false,
  },
  yuanbao: {
    id: "yuanbao",
    name: "元宝",
    shortName: "元宝",
    protocol: "responses",
    auth: "bearer",
    cors: "unsupported",
    defaultModel: "hy4",
    models: YUANBAO_MODELS,
    baseUrl: "https://tokenhub.tencentmaas.com",
    path: "/v1/responses",
    docsUrl: "https://cloud.tencent.com/document/product/1823/132358",
    keyHint: "腾讯云 TokenHub 控制台 → API Key",
    notes: [
      "元宝目前只支持 Responses 协议，不支持 Anthropic 格式。",
      "请使用 hy4；hy4-flash 不支持联网搜索。",
      "接口只返回回答引用 annotations，没有完整检索结果；来源列表会标记为「回答引用」。",
      "接口不返回浏览器 CORS 头，网页版直连通常会被拦截；桌面版可直连，也可配置代理。",
    ],
    supportsMaxToolCalls: false,
  },
};

export const PROVIDER_LIST: ProviderDefinition[] = Object.values(PROVIDER_DEFINITIONS);

export const PROVIDER_MAP = PROVIDER_DEFINITIONS;

export const MODEL_OPTIONS: ModelOption[] = PROVIDER_LIST.flatMap((provider) => provider.models);

export const MODEL_MAP = Object.fromEntries(
  MODEL_OPTIONS.map((model) => [model.value, model]),
) as Record<string, ModelOption>;

export const PROVIDER_MODEL_MAP = Object.fromEntries(
  PROVIDER_LIST.map((provider) => [provider.id, provider.models]),
) as Record<ProviderId, ModelOption[]>;

export function isProviderId(value: unknown): value is ProviderId {
  return (
    value === "deepseek" || value === "doubao" || value === "qwen" || value === "yuanbao"
  );
}

export function getProvider(value: string | undefined | null): ProviderDefinition {
  return isProviderId(value) ? PROVIDER_DEFINITIONS[value] : PROVIDER_DEFINITIONS.deepseek;
}

export function getProviderLabel(value: string | undefined | null): string {
  return getProvider(value).name;
}

export function getProviderModels(provider: ProviderId): ModelOption[] {
  return PROVIDER_DEFINITIONS[provider].models;
}

export function getDefaultModel(provider: ProviderId): string {
  return PROVIDER_DEFINITIONS[provider].defaultModel;
}

export function resolveEndpoint(
  providerId: ProviderId,
  options: { baseUrl?: string; workspace?: string } = {},
): string {
  const provider = getProvider(providerId);
  const override = options.baseUrl?.trim();

  if (override) {
    const clean = override.replace(/\/+$/, "");
    if (/\/(messages|responses)$/i.test(clean)) return clean;
    return `${clean}${provider.path}`;
  }

  const base =
    typeof provider.baseUrl === "function"
      ? provider.baseUrl({ workspace: options.workspace })
      : provider.baseUrl;

  if (!base) {
    throw new ProviderConfigError(
      providerId === "qwen"
        ? "请填写千问 Workspace，或配置代理地址。"
        : `请配置 ${provider.name} 的 API 地址。`,
    );
  }

  return `${base.replace(/\/+$/, "")}${provider.path}`;
}

export function buildHeaders(providerId: ProviderId, apiKey: string): Record<string, string> {
  const provider = getProvider(providerId);
  const headers: Record<string, string> = {
    "content-type": "application/json",
  };

  if (provider.protocol === "anthropic") {
    headers["anthropic-version"] = ANTHROPIC_VERSION;
  }

  const key = apiKey.trim();
  if (key) {
    if (provider.auth === "bearer") headers.authorization = `Bearer ${key}`;
    else headers["x-api-key"] = key;
  }

  return headers;
}

export function buildAnthropicTools(maxUses: number): unknown[] {
  const limit = Math.max(1, Math.round(maxUses || 5));
  // DeepSeek 的 Anthropic 兼容端点同时接受 web_search_20250305；
  // 官方示例使用 deepseek_web_search，解析器两种 name 都能识别。
  // 这里沿用已在线上验证可用的 web_search_20250305，以保留 max_uses 控制。
  return [{ type: "web_search_20250305", name: "web_search", max_uses: limit }];
}

export function buildResponsesTools(providerId: ProviderId): unknown[] {
  if (providerId === "deepseek") {
    return [{ type: "deepseek_web_search" }, { type: "deepseek_read_url" }];
  }
  if (providerId === "doubao") {
    return [{ type: "web_search", sources: ["doubao"] }];
  }
  return [{ type: "web_search" }];
}
