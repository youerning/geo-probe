import { describe, expect, it } from "vitest";
import { ProviderConfigError } from "@/lib/providers/errors";
import { buildHeaders, getProvider, resolveEndpoint } from "@/lib/providers/registry";

describe("resolveEndpoint", () => {
  it("builds defaults for direct providers", () => {
    expect(resolveEndpoint("deepseek")).toBe(
      "https://api.deepseek.com/anthropic/v1/messages",
    );
    expect(resolveEndpoint("doubao")).toBe(
      "https://ark.cn-beijing.volces.com/api/compatible/v1/messages",
    );
    expect(resolveEndpoint("yuanbao")).toBe("https://tokenhub.tencentmaas.com/v1/responses");
  });

  it("builds the Qwen workspace host", () => {
    expect(resolveEndpoint("qwen", { workspace: "ws-123" })).toBe(
      "https://ws-123.cn-beijing.maas.aliyuncs.com/apps/anthropic/v1/messages",
    );
  });

  it("requires a Qwen workspace when no base URL is set", () => {
    expect(() => resolveEndpoint("qwen")).toThrow(ProviderConfigError);
    expect(() => resolveEndpoint("qwen")).toThrow(/Workspace/);
  });

  it("appends the provider path to a proxy base URL", () => {
    expect(resolveEndpoint("qwen", { baseUrl: "https://proxy.example.com/qwen" })).toBe(
      "https://proxy.example.com/qwen/apps/anthropic/v1/messages",
    );
    expect(resolveEndpoint("yuanbao", { baseUrl: "https://proxy.example.com/yuanbao/" })).toBe(
      "https://proxy.example.com/yuanbao/v1/responses",
    );
  });

  it("uses a full endpoint override as-is", () => {
    expect(
      resolveEndpoint("deepseek", {
        baseUrl: "https://proxy.example.com/custom/responses",
      }),
    ).toBe("https://proxy.example.com/custom/responses");
  });
});

describe("buildHeaders", () => {
  it("uses x-api-key for DeepSeek and Doubao", () => {
    const headers = buildHeaders("deepseek", "sk-test");
    expect(headers["x-api-key"]).toBe("sk-test");
    expect(headers.authorization).toBeUndefined();
    expect(headers["anthropic-version"]).toBe("2023-06-01");
  });

  it("uses Bearer for Qwen", () => {
    const headers = buildHeaders("qwen", "sk-test");
    expect(headers.authorization).toBe("Bearer sk-test");
    expect(headers["x-api-key"]).toBeUndefined();
  });

  it("omits auth when the key is empty", () => {
    const headers = buildHeaders("yuanbao", "");
    expect(headers.authorization).toBeUndefined();
  });

  it("exposes provider labels", () => {
    expect(getProvider("doubao").name).toBe("豆包");
    expect(getProvider("unknown").name).toBe("DeepSeek");
  });
});
