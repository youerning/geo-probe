import { afterEach, describe, expect, it, vi } from "vitest";
import { postProviderJson } from "@/lib/providers/http";
import { getProvider } from "@/lib/providers/registry";
import { setHttpTransport, type HttpTransport } from "@/lib/providers/transport";

const provider = getProvider("qwen");

afterEach(() => {
  setHttpTransport(null);
});

describe("postProviderJson transport seam", () => {
  it("sends the request through the installed transport", async () => {
    const transport = vi.fn<HttpTransport>(async () => ({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ ok: 1 }),
    }));
    setHttpTransport(transport);

    const data = await postProviderJson({
      provider,
      endpoint: "https://example.com/v1/messages",
      apiKey: "secret",
      body: { hello: "world" },
      timeoutMs: 1_000,
    });

    expect(data).toEqual({ ok: 1 });
    expect(transport).toHaveBeenCalledOnce();
    const [url, init] = transport.mock.calls[0];
    expect(url).toBe("https://example.com/v1/messages");
    expect(init.method).toBe("POST");
    expect(init.headers.authorization).toBe("Bearer secret");
    expect(init.headers["anthropic-version"]).toBeTruthy();
    expect(init.body).toBe(JSON.stringify({ hello: "world" }));
    expect(init.timeoutMs).toBe(1_000);
  });

  it("keeps the timeout message when the transport reports a timeout", async () => {
    setHttpTransport(async () => {
      throw new DOMException("Timed out", "TimeoutError");
    });

    await expect(
      postProviderJson({
        provider,
        endpoint: "https://example.com/v1/messages",
        apiKey: "secret",
        body: {},
        timeoutMs: 2_000,
      }),
    ).rejects.toMatchObject({
      name: "ProviderApiError",
      code: "timeout",
      retryable: true,
      message: expect.stringContaining("2 秒"),
    });
  });

  it("maps HTTP errors from the transport response", async () => {
    setHttpTransport(async () => ({
      ok: false,
      status: 401,
      text: async () => JSON.stringify({ error: { message: "bad key" } }),
    }));

    await expect(
      postProviderJson({
        provider,
        endpoint: "https://example.com/v1/messages",
        apiKey: "secret",
        body: {},
      }),
    ).rejects.toMatchObject({
      status: 401,
      message: "bad key",
    });
  });

  it("rethrows external cancellation untouched", async () => {
    const controller = new AbortController();
    setHttpTransport(async () => {
      controller.abort();
      throw new DOMException("Aborted", "AbortError");
    });

    await expect(
      postProviderJson({
        provider,
        endpoint: "https://example.com/v1/messages",
        apiKey: "secret",
        body: {},
        signal: controller.signal,
      }),
    ).rejects.toMatchObject({ name: "AbortError" });
  });
});
