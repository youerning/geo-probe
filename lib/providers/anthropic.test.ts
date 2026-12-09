import { describe, expect, it } from "vitest";
import { parseAnthropicResponse } from "@/lib/providers/anthropic";
import { getProvider } from "@/lib/providers/registry";

const deepseek = getProvider("deepseek");

describe("parseAnthropicResponse", () => {
  it("parses multiple queries, skips open_page, and keeps tool results", () => {
    const result = parseAnthropicResponse(
      {
        id: "msg_1",
        model: "deepseek-v4-flash",
        stop_reason: "end_turn",
        content: [
          { type: "thinking", thinking: "plan" },
          {
            type: "server_tool_use",
            id: "srvtoolu_1",
            name: "deepseek_web_search",
            input: { action: "search", queries: ["q1", "q2"] },
          },
          {
            type: "server_tool_use",
            id: "srvtoolu_2",
            name: "deepseek_web_search",
            input: { action: "open_page", url: "https://a.com" },
          },
          {
            type: "web_search_tool_result",
            tool_use_id: "srvtoolu_1",
            content: [
              {
                type: "web_search_result",
                title: "A",
                url: "https://a.com",
                page_age: "2026-07-09T16:00:00+00:00",
              },
              { type: "web_search_result", title: "B", url: "https://b.com" },
            ],
          },
          { type: "text", text: "answer" },
        ],
        usage: {
          input_tokens: 10,
          output_tokens: 20,
          cache_read_input_tokens: 5,
          server_tool_use: { web_search_requests: 1 },
        },
      },
      { provider: deepseek, model: "deepseek-v4-flash" },
    );

    expect(result.answer).toBe("answer");
    expect(result.queries).toHaveLength(1);
    expect(result.queries[0]).toMatchObject({
      id: "srvtoolu_1",
      query: "q1；q2",
      resultCount: 2,
    });
    expect(result.sources).toHaveLength(2);
    expect(result.sources[0]).toMatchObject({
      queryId: "srvtoolu_1",
      rank: 1,
      title: "A",
      url: "https://a.com",
      kind: "retrieved",
    });
    expect(result.usage).toEqual({
      inputTokens: 10,
      outputTokens: 20,
      cacheReadTokens: 5,
      webSearchRequests: 1,
    });
  });

  it("supports singular query and cached token fallback", () => {
    const result = parseAnthropicResponse(
      {
        content: [
          {
            type: "server_tool_use",
            id: "s1",
            name: "web_search",
            input: { query: "single query" },
          },
          {
            type: "web_search_tool_result",
            tool_use_id: "s1",
            content: [{ type: "web_search_result", title: "A", url: "https://a.com" }],
          },
          { type: "text", text: "ok" },
        ],
        usage: { input_tokens: 1, output_tokens: 2, prompt_tokens_details: { cached_tokens: 7 } },
      },
      { provider: deepseek, model: "deepseek-v4-flash" },
    );

    expect(result.queries[0].query).toBe("single query");
    expect(result.queries[0].resultCount).toBe(1);
    expect(result.usage.cacheReadTokens).toBe(7);
    expect(result.usage.webSearchRequests).toBe(1);
  });

  it("records tool result errors", () => {
    const result = parseAnthropicResponse(
      {
        content: [
          {
            type: "server_tool_use",
            id: "s1",
            name: "web_search",
            input: { query: "q" },
          },
          {
            type: "web_search_tool_result",
            tool_use_id: "s1",
            content: { type: "web_search_tool_result_error", error_code: "max_uses_exceeded" },
          },
          { type: "text", text: "ok" },
        ],
      },
      { provider: deepseek, model: "deepseek-v4-flash" },
    );

    expect(result.queries[0].error).toBe("max_uses_exceeded");
    expect(result.sources).toHaveLength(0);
  });
});
