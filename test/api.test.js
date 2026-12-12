import assert from "node:assert/strict";
import test from "node:test";
import { handleApi } from "../server/api.js";
import { createMockStore } from "../server/mock-store.js";

const origin = "http://127.0.0.1:4319";

function startApi() {
  const store = createMockStore();
  return (path, method = "GET", body, headers = {}) => handleApi(new Request(origin + path, {
    method,
    body,
    headers: { Origin: origin, "Content-Type": "application/json", ...headers },
  }), store);
}

test("creates an item and sets its completion state explicitly", async () => {
  const request = startApi();
  const created = await request("/api/items", "POST", JSON.stringify({ title: "  <b>Poster</b>  " }));
  assert.equal(created.status, 201);
  const item = await created.json();
  assert.equal(item.title, "<b>Poster</b>");
  assert.equal(item.done, false);

  for (const done of [true, true, false]) {
    const updated = await request(`/api/items/${item.id}`, "PATCH", JSON.stringify({ done }));
    assert.equal(updated.status, 200);
    assert.equal((await updated.json()).done, done);
  }

  const items = await (await request("/api/items")).json();
  assert.deepEqual(items.map(({ id }) => id), [1, item.id]);
  assert.equal(items.at(-1).done, false);
});

test("rejects invalid writes without changing the checklist", async () => {
  const request = startApi();
  const initial = await (await request("/api/items")).json();
  const badWrites = [
    ["{", {}, 400],
    [JSON.stringify({ title: "  " }), {}, 400],
    [JSON.stringify({ title: "x".repeat(101) }), {}, 400],
    [JSON.stringify({ title: "x".repeat(4096) }), {}, 413],
    [JSON.stringify({ title: "Poster" }), { Origin: "http://127.0.0.1:4321" }, 403],
    [JSON.stringify({ title: "Poster" }), { "Content-Type": "text/plain" }, 415],
  ];
  for (const [body, headers, status] of badWrites) {
    const result = await request("/api/items", "POST", body, headers);
    assert.equal(result.status, status);
    assert.equal(typeof (await result.json()).error, "string");
  }

  const invalidUpdate = await request("/api/items/1", "PATCH", JSON.stringify({ done: "false" }));
  assert.equal(invalidUpdate.status, 400);
  assert.deepEqual(await (await request("/api/items")).json(), initial);
});

test("distinguishes bad IDs, missing items, unsupported methods and unknown routes", async () => {
  const request = startApi();
  const body = JSON.stringify({ done: true });
  assert.equal((await request("/api/items/abc", "PATCH", body)).status, 400);
  assert.equal((await request("/api/items/999", "PATCH", body)).status, 404);
  const disallowed = await request("/api/items", "DELETE");
  assert.equal(disallowed.status, 405);
  assert.equal(disallowed.headers.get("Allow"), "GET, POST");
  assert.equal((await request("/api/unknown")).status, 404);
});
