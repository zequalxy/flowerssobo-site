/** Read-only readiness probe for the API-key based website order integration. */
type HealthConfig = {
  baseUrl: string;
  apiKey: string;
};

type HealthInput = { config: HealthConfig | null; storeId?: string };

type HealthResult =
  | { ok: true }
  | { ok: false; reason: string; upstreamStatus?: number };

const JSON_API = "application/vnd.api+json";
const TIMEOUT_MS = 6_000;
const CACHE_MS = 10_000;

export async function probePosifloraOrders(
  { config, storeId }: HealthInput,
  request: typeof fetch = fetch,
): Promise<HealthResult> {
  if (!config || !config.apiKey || !storeId?.trim()) {
    return { ok: false, reason: "missing_config" };
  }

  let url: URL;
  try {
    url = new URL(config.baseUrl);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.search ||
      url.hash ||
      !url.pathname.endsWith("/api")
    ) {
      return { ok: false, reason: "invalid_base_url" };
    }
  } catch {
    return { ok: false, reason: "invalid_base_url" };
  }

  try {
    const response = await request(`${url.href}/v1/stores`, {
      method: "GET",
      headers: { Accept: JSON_API, "X-Api-Key": config.apiKey },
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!response.ok) {
      // Do not read or log potentially sensitive upstream error bodies.
      await response.body?.cancel();
      return { ok: false, reason: "upstream_http", upstreamStatus: response.status };
    }

    const payload: unknown = await response.json();
    if (
      !payload ||
      typeof payload !== "object" ||
      !("data" in payload) ||
      !Array.isArray(payload.data)
    ) {
      return { ok: false, reason: "invalid_response" };
    }

    const found = payload.data.some(
      (row: unknown) =>
        row !== null &&
        typeof row === "object" &&
        "id" in row &&
        row.id === storeId &&
        "type" in row &&
        row.type === "stores",
    );
    return found ? { ok: true } : { ok: false, reason: "store_not_found" };
  } catch {
    // Includes network errors, timeout, malformed JSON and refused redirects.
    // Never return the raw error, response body, API key or store details.
    return { ok: false, reason: "upstream_unavailable" };
  }
}

/** Short process-local coalescing protects the third-party API on a public route. */
export function createOrdersHealthHandler(
  readInput: () => HealthInput,
  request: typeof fetch = fetch,
  now: () => number = Date.now,
): () => Promise<Response> {
  let cached: { result: HealthResult; until: number } | undefined;
  let pending: Promise<HealthResult> | undefined;

  return async () => {
    let result: HealthResult;
    if (cached && now() < cached.until) {
      result = cached.result;
    } else {
      pending ??= probePosifloraOrders(readInput(), request)
        .then((value) => {
          if (!value.ok) {
            console.warn("Posiflora orders health:", value.reason, value.upstreamStatus ?? "");
          }
          cached = { result: value, until: now() + CACHE_MS };
          return value;
        })
        .finally(() => {
          pending = undefined;
        });
      result = await pending;
    }

    return Response.json(
      { ok: result.ok },
      {
        status: result.ok ? 200 : 503,
        headers: { "Cache-Control": "no-store" },
      },
    );
  };
}
