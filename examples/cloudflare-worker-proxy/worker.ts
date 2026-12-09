type Env = {
  DEEPSEEK_API_KEY?: string;
  DOUBAO_API_KEY?: string;
  QWEN_API_KEY?: string;
  QWEN_WORKSPACE?: string;
  YUANBAO_API_KEY?: string;
  ALLOWED_ORIGIN?: string;
};

type Route = {
  upstream: string;
  auth: "x-api-key" | "bearer";
  protocol: "anthropic" | "responses";
  envKey?: string;
};

function corsHeaders(env: Env): Headers {
  const headers = new Headers();
  headers.set("access-control-allow-origin", env.ALLOWED_ORIGIN || "*");
  headers.set("access-control-allow-methods", "POST, OPTIONS");
  headers.set(
    "access-control-allow-headers",
    "content-type, x-api-key, authorization, anthropic-version",
  );
  headers.set("access-control-max-age", "86400");
  headers.set("vary", "origin");
  return headers;
}

function resolveRoute(pathname: string, env: Env): Route | { error: string } | null {
  if (pathname === "/deepseek/anthropic/v1/messages" || pathname === "/anthropic/v1/messages") {
    return {
      upstream: "https://api.deepseek.com/anthropic/v1/messages",
      auth: "x-api-key",
      protocol: "anthropic",
      envKey: env.DEEPSEEK_API_KEY,
    };
  }

  if (pathname === "/doubao/api/compatible/v1/messages") {
    return {
      upstream: "https://ark.cn-beijing.volces.com/api/compatible/v1/messages",
      auth: "x-api-key",
      protocol: "anthropic",
      envKey: env.DOUBAO_API_KEY,
    };
  }

  if (pathname === "/qwen/apps/anthropic/v1/messages") {
    if (!env.QWEN_WORKSPACE) {
      return { error: "Proxy is missing QWEN_WORKSPACE" };
    }
    return {
      upstream: `https://${env.QWEN_WORKSPACE}.cn-beijing.maas.aliyuncs.com/apps/anthropic/v1/messages`,
      auth: "bearer",
      protocol: "anthropic",
      envKey: env.QWEN_API_KEY,
    };
  }

  if (pathname === "/yuanbao/v1/responses") {
    return {
      upstream: "https://tokenhub.tencentmaas.com/v1/responses",
      auth: "bearer",
      protocol: "responses",
      envKey: env.YUANBAO_API_KEY,
    };
  }

  return null;
}

function buildProxyHeaders(route: Route, request: Request): Headers | null {
  const headers = new Headers();
  headers.set("content-type", "application/json");

  if (route.auth === "bearer") {
    const incoming = request.headers.get("authorization");
    const value = route.envKey ? `Bearer ${route.envKey}` : incoming;
    if (!value) return null;
    headers.set("authorization", value);
  } else {
    const value = route.envKey || request.headers.get("x-api-key") || "";
    if (!value) return null;
    headers.set("x-api-key", value);
  }

  const anthropicVersion = request.headers.get("anthropic-version");
  if (route.protocol === "anthropic") {
    headers.set("anthropic-version", anthropicVersion || "2023-06-01");
  }

  return headers;
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers: corsHeaders(env) });
    }

    const route = resolveRoute(pathname, env);
    if (!route) {
      return new Response("Not found", { status: 404, headers: corsHeaders(env) });
    }
    if ("error" in route) {
      return new Response(route.error, { status: 500, headers: corsHeaders(env) });
    }

    const headers = buildProxyHeaders(route, request);
    if (!headers) {
      return new Response("Proxy is missing an API key; set a Worker secret or send a key.", {
        status: 500,
        headers: corsHeaders(env),
      });
    }

    const body = await request.text();
    const upstream = await fetch(route.upstream, {
      method: "POST",
      headers,
      body,
    });

    const responseHeaders = corsHeaders(env);
    const contentType = upstream.headers.get("content-type");
    if (contentType) responseHeaders.set("content-type", contentType);

    return new Response(upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  },
};

export default worker;
