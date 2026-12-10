import { describe, expect, it, vi } from "vitest";
import {
  createDesktopTransport,
  type DesktopBridge,
  type DesktopHttpResult,
} from "@/lib/desktop/bridge";

function createBridge(overrides: Partial<DesktopBridge> = {}): DesktopBridge {
  return {
    httpPost: vi.fn(async () => ({
      kind: "response" as const,
      status: 200,
      ok: true,
      body: '{"ok":true}',
    })),
    httpAbort: vi.fn(),
    info: vi.fn(),
    openExternal: vi.fn(),
    latestRelease: vi.fn(),
    ...overrides,
  };
}

const init = {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: "{}",
  timeoutMs: 5_000,
};

describe("createDesktopTransport", () => {
  it("forwards the request to the main process and returns the response", async () => {
    const bridge = createBridge();
    const transport = createDesktopTransport(bridge);

    const response = await transport("https://example.com/v1/messages", init);

    expect(await response.text()).toBe('{"ok":true}');
    expect(response.ok).toBe(true);
    expect(response.status).toBe(200);
    expect(bridge.httpPost).toHaveBeenCalledWith(
      expect.objectContaining({
        url: "https://example.com/v1/messages",
        method: "POST",
        body: "{}",
        timeoutMs: 5_000,
      }),
    );
  });

  it("maps timeout results to TimeoutError", async () => {
    const bridge = createBridge({
      httpPost: vi.fn(async () => ({ kind: "timeout" as const })),
    });

    await expect(createDesktopTransport(bridge)("https://example.com", init)).rejects.toMatchObject(
      { name: "TimeoutError" },
    );
  });

  it("maps aborted results to AbortError", async () => {
    const bridge = createBridge({
      httpPost: vi.fn(async () => ({ kind: "aborted" as const })),
    });

    await expect(createDesktopTransport(bridge)("https://example.com", init)).rejects.toMatchObject(
      { name: "AbortError" },
    );
  });

  it("tells the main process to abort when the signal fires", async () => {
    const controller = new AbortController();
    const bridge = createBridge({
      httpPost: vi.fn<DesktopBridge["httpPost"]>(
        () =>
          new Promise<DesktopHttpResult>((resolve) => {
            controller.signal.addEventListener("abort", () =>
              resolve({ kind: "aborted" }),
            );
          }),
      ),
    });

    const pending = createDesktopTransport(bridge)("https://example.com", {
      ...init,
      signal: controller.signal,
    });
    controller.abort();

    await expect(pending).rejects.toMatchObject({ name: "AbortError" });
    expect(bridge.httpAbort).toHaveBeenCalledOnce();
  });
});
