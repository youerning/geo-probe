import { describe, expect, it } from "vitest";
import { parseResponsesResponse } from "@/lib/providers/responses";
import { getProvider } from "@/lib/providers/registry";

const deepseek = getProvider("deepseek");
const yuanbao = getProvider("yuanbao");
const qwen = getProvider("qwen");

describe("parseResponsesResponse", () => {
  it("parses DeepSeek web_search_call sources", () => {
    const result = parseResponsesResponse(
      {
        id: "resp_1",
        model: "deepseek-flash",
        status: "completed",
        output: [
          { type: "reasoning", id: "r1" },
          {
            type: "web_search_call",
            id: "ws1",
            action: {
              type: "search",
              queries: ["q1", "q2"],
              sources: [
                {
                  type: "url",
                  url: "https://a.com",
                  title: "A",
                  snippet: "snippet",
                  site_name: "site",
                  published_at: "2026-07-09T16:00:00+00:00",
                },
                { type: "url", url: "https://b.com" },
              ],
            },
          },
          {
            type: "message",
            content: [
              {
                type: "output_text",
                text: "answer",
                annotations: [{ type: "url_citation", url: "https://a.com", title: "A" }],
              },
            ],
          },
        ],
        usage: {
          input_tokens: 10,
          output_tokens: 20,
          input_tokens_details: { cached_tokens: 3 },
          tool_usage: { web_search: 1 },
        },
      },
      { provider: deepseek, model: "deepseek-flash" },
    );

    expect(result.answer).toBe("answer");
    expect(result.queries).toHaveLength(1);
    expect(result.queries[0]).toMatchObject({ query: "q1；q2", resultCount: 2 });
    expect(result.sources).toHaveLength(2);
    expect(result.sources[0]).toMatchObject({
      kind: "retrieved",
      title: "A",
      url: "https://a.com",
      snippet: "snippet",
      siteName: "site",
    });
    expect(result.usage).toEqual({
      inputTokens: 10,
      outputTokens: 20,
      cacheReadTokens: 3,
      webSearchRequests: 1,
    });
  });

  it("supports URL-only sources from Qwen Responses", () => {
    const result = parseResponsesResponse(
      {
        output: [
          {
            type: "web_search_call",
            id: "ws1",
            action: {
              type: "search",
              queries: ["q1"],
              sources: [
                { type: "url", url: "https://a.com" },
                { type: "url", url: "https://b.com" },
              ],
            },
          },
          { type: "message", content: [{ type: "output_text", text: "ok" }] },
        ],
      },
      { provider: qwen, model: "qwen4-max" },
    );

    expect(result.sources).toHaveLength(2);
    expect(result.sources[0].title).toBe("");
    expect(result.sources[0].kind).toBe("retrieved");
  });

  it("uses annotations as citation sources when there are no action sources", () => {
    const result = parseResponsesResponse(
      {
        output: [
          {
            type: "web_search_call",
            id: "ws1",
            action: { type: "search", query: "q1", queries: ["q1"] },
          },
          {
            type: "web_search_call",
            id: "ws2",
            action: { type: "search", query: "q2", queries: ["q2"] },
          },
          {
            type: "message",
            content: [
              {
                type: "output_text",
                text: "answer",
                annotations: [
                  {
                    type: "url_citation",
                    url: "https://a.com",
                    title: "A",
                    publish_time: "2026-07-09T16:00:00+00:00",
                  },
                  { type: "url_citation", url: "https://a.com", title: "A duplicate" },
                ],
              },
            ],
          },
        ],
        usage: { input_tokens: 1, output_tokens: 2, tool_usage: { web_search_call: 2 } },
      },
      { provider: yuanbao, model: "hy4" },
    );

    expect(result.queries).toHaveLength(3);
    expect(result.queries[2]).toMatchObject({ id: "answer_citations", query: "回答引用" });
    expect(result.sources).toHaveLength(1);
    expect(result.sources[0]).toMatchObject({
      kind: "citation",
      title: "A",
      query: "回答引用",
      queryId: "answer_citations",
    });
    expect(result.usage.webSearchRequests).toBe(2);
  });
});
