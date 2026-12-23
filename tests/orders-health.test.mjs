import assert from "node:assert/strict";
import test from "node:test";
import {
  createOrdersHealthHandler,
  probePosifloraOrders,
} from "../lib/posiflora-order-health.ts";

const input = {
  config: { baseUrl: "https://api.posiflora.com/api", apiKey: "test-key-not-real" },
  storeId: "test-store",
};

const storeResponse = (id = input.storeId) =>
  Response.json({ data: [{ id, type: "stores", attributes: { title: "Not returned" } }] });

test("valid store: GET only, actual configuration, no cache or redirect", async () => {
  const mock = async (url, opts) => {
    assert.equal(url, "https://api.posiflora.com/api/v1/stores");
    assert.equal(opts.method, "GET");
    assert.equal(opts.body, undefined);
    assert.equal(opts.headers["X-Api-Key"], input.config.apiKey);
    assert.equal(opts.headers.Accept, "application/vnd.api+json");
    assert.equal(opts.cache, "no-store");
    assert.equal(opts.redirect, "error");
    assert.ok(opts.signal instanceof AbortSignal);
    return storeResponse();
  };
  assert.deepEqual(await probePosifloraOrders(input, mock), { ok: true });
});

test("missing configuration or invalid URL never calls upstream", async () => {
  const nothing = async () => assert.fail("unexpected fetch");
  for (const candidate of [
    { ...input, config: null },
    { ...input, storeId: "" },
    { ...input, config: { ...input.config, apiKey: "" } },
    { ...input, config: { ...input.config, baseUrl: "http://example.test/api" } },
    { ...input, config: { ...input.config, baseUrl: "https://example.test" } },
    { ...input, config: { ...input.config, baseUrl: "https://example.test/api?x=1" } },
  ]) assert.equal((await probePosifloraOrders(candidate, nothing)).ok, false);
});

test("upstream 401, 403, 404, 429 and 5xx cause failure", async () => {
  for (const status of [401, 403, 404, 429, 500, 503]) {
    const result = await probePosifloraOrders(input, async () =>
      new Response("sensitive upstream message", { status }));
    assert.deepEqual(result, { ok: false, reason: "upstream_http", upstreamStatus: status });
  }
});

test("wrong store or malformed upstream body fails closed", async () => {
  for (const response of [
    storeResponse("different-store"),
    Response.json({ data: [] }),
    Response.json({ data: null }),
    Response.json({ data: [{ id: input.storeId, type: "workers" }] }),
    new Response("<html>wrong host</html>"),
  ]) assert.equal((await probePosifloraOrders(input, async () => response)).ok, false);
});

test("network rejection and timeout are unhealthy", async () => {
  for (const error of [new TypeError("fetch failed"), new DOMException("timeout", "TimeoutError")]) {
    assert.equal((await probePosifloraOrders(input, async () => { throw error; })).ok, false);
  }
});

test("handler maps to 200/503, no-store, and never returns credentials or internal data", async () => {
  const good = createOrdersHealthHandler(() => input, async () => storeResponse());
  const bad = createOrdersHealthHandler(() => input, async () =>
    new Response("secret and customer data", { status: 403 }));
  for (const [handler, status, ok] of [[good, 200, true], [bad, 503, false]]) {
    const response = await handler();
    assert.equal(response.status, status);
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.deepEqual(await response.json(), { ok });
  }
});

test("concurrent checks coalesce; fresh probe notices failure and subsequent recovery", async () => {
  let calls = 0;
  let time = 0;
  const handler = createOrdersHealthHandler(
    () => input,
    async () => (++calls === 2 ? new Response("", { status: 503 }) : storeResponse()),
    () => time,
  );
  const responses = await Promise.all([handler(), handler(), handler()]);
  assert.deepEqual(responses.map(r => r.status), [200, 200, 200]);
  assert.equal(calls, 1);
  time = 9_999;
  assert.equal((await handler()).status, 200);
  assert.equal(calls, 1);
  time = 10_000;
  assert.equal((await handler()).status, 503);
  assert.equal(calls, 2);
  time = 20_000;
  assert.equal((await handler()).status, 200);
  assert.equal(calls, 3);
});
