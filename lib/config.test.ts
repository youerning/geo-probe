import { describe, expect, it } from "vitest";
import { getProviderBaseUrl, normalizeAppSettings } from "@/lib/config";

describe("normalizeAppSettings", () => {
  it("migrates legacy single-provider settings to DeepSeek", () => {
    const settings = normalizeAppSettings({
      defaultModel: "deepseek-v4-pro",
      customApiBase: "https://proxy.example.com",
    });

    expect(settings.provider).toBe("deepseek");
    expect(settings.defaultModel).toBe("deepseek-v4-pro");
    expect(settings.customApiBase).toBe("https://proxy.example.com");
    expect(settings.providerModels.deepseek).toBe("deepseek-v4-pro");
    expect(settings.providerBaseUrls.deepseek).toBe("https://proxy.example.com");
  });

  it("does not copy one provider's model or base to another provider", () => {
    const settings = normalizeAppSettings({
      provider: "doubao",
      defaultModel: "deepseek-v4-pro",
      customApiBase: "https://deepseek-proxy.example.com",
      providerModels: { deepseek: "deepseek-v4-pro" },
      providerBaseUrls: { deepseek: "https://deepseek-proxy.example.com" },
    });

    expect(settings.provider).toBe("doubao");
    expect(settings.defaultModel).toBe("doubao-seed-2-1-pro-260915");
    expect(settings.customApiBase).toBe("");
    expect(settings.providerModels.doubao).toBeUndefined();
  });

  it("resolves the saved base URL for a provider", () => {
    const settings = normalizeAppSettings({
      provider: "qwen",
      providerBaseUrls: { qwen: "https://proxy.example.com/qwen" },
    });

    expect(getProviderBaseUrl(settings, "qwen")).toBe("https://proxy.example.com/qwen");
    expect(getProviderBaseUrl(settings, "deepseek")).toBe("");
  });
});
