import type { ProbeUsage, RawSource, SearchQuery } from "@/lib/types";

export type ProviderId = "deepseek" | "doubao" | "qwen" | "yuanbao";

export type ProviderProtocol = "anthropic" | "responses";

export type ProviderAuth = "x-api-key" | "bearer";

export type ProviderCors = "supported" | "unsupported" | "unknown";

export type ModelOption = {
  value: string;
  label: string;
  shortLabel: string;
  description: string;
  inputPerMillion: number;
  outputPerMillion: number;
  searchPerCall: number;
  pricingKnown: boolean;
  provider: ProviderId;
};

export type ProviderConfig = {
  provider: ProviderId;
  apiKey: string;
  baseUrl?: string;
  workspace?: string;
  model: string;
  maxTokens: number;
  maxUses: number;
  systemPrompt: string;
  temperature?: number;
};

export type ProbeResult = {
  answer: string;
  queries: SearchQuery[];
  sources: RawSource[];
  usage: ProbeUsage;
  requestId?: string;
  stopReason?: string | null;
  model: string;
};

export type ProviderDefinition = {
  id: ProviderId;
  name: string;
  shortName: string;
  protocol: ProviderProtocol;
  auth: ProviderAuth;
  cors: ProviderCors;
  defaultModel: string;
  models: ModelOption[];
  baseUrl: string | ((ctx: { workspace?: string }) => string | null);
  path: string;
  docsUrl: string;
  keyHint: string;
  notes: string[];
  requiresWorkspace?: boolean;
  supportsMaxToolCalls?: boolean;
};

export type ProviderCredentials = {
  apiKey: string;
  baseUrl?: string;
  workspace?: string;
};
