import { cleanTitle, titleError } from "../src/title.js";

const maxBodyBytes = 4096;

function json(value, status = 200, headers = {}) {
  return Response.json(value, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function problem(error, status, headers) {
  return json({ error }, status, headers);
}

async function readJson(request) {
  const mediaType = request.headers.get("Content-Type")?.split(";", 1)[0].trim().toLowerCase();
  if (mediaType !== "application/json") {
    return { error: problem("Send a JSON request body.", 415) };
  }

  const reader = request.body?.getReader();
  if (!reader) return { error: problem("Send a JSON object.", 400) };

  const bytes = new Uint8Array(maxBodyBytes);
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.byteLength > maxBodyBytes) {
        await reader.cancel();
        return { error: problem("The request body is too large.", 413) };
      }
      bytes.set(value, length);
      length += value.byteLength;
    }

    const value = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, length)));
    if (value !== null && typeof value === "object" && !Array.isArray(value)) return { value };
  } catch {
    return { error: problem("Send a valid JSON object.", 400) };
  } finally {
    reader.releaseLock();
  }
  return { error: problem("Send a valid JSON object.", 400) };
}

export async function handleApi(request, store) {
  const url = new URL(request.url);
  const collection = url.pathname === "/api/items";
  const itemPath = /^\/api\/items\/([^/]+)$/.exec(url.pathname);
  if (!collection && !itemPath) return problem("Unknown API route.", 404);

  const allowed = collection ? ["GET", "POST"] : ["PATCH"];
  if (!allowed.includes(request.method)) {
    return problem("This method is unavailable for this route.", 405, { Allow: allowed.join(", ") });
  }

  try {
    if (request.method === "GET") return json(await store.list());

    if (request.headers.get("Origin") !== url.origin) {
      return problem("Write requests must come from the checklist's origin.", 403);
    }

    const { error, value } = await readJson(request);
    if (error) return error;

    if (request.method === "POST") {
      const title = cleanTitle(value.title);
      if (title === null) return problem(titleError, 400);
      return json(await store.create(title), 201);
    }

    const id = Number(itemPath[1]);
    if (!/^[1-9][0-9]*$/.test(itemPath[1]) || !Number.isSafeInteger(id) || typeof value.done !== "boolean") {
      return problem("Use a positive item ID and a Boolean done value.", 400);
    }

    const item = await store.setDone(id, value.done);
    return item ? json(item) : problem("Item not found.", 404);
  } catch {
    console.error("Checklist storage request failed:", request.method, collection ? "/api/items" : "/api/items/:id");
    return problem("The checklist could not access its storage. Check the server setup.", 500);
  }
}
