import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { Readable } from "node:stream";
import { handleApi } from "./api.js";
import { createMockStore } from "./mock-store.js";

const [mode, port] = process.argv.slice(2);
if (!["browser", "mock"].includes(mode) || !Number.isInteger(Number(port))) {
  throw new Error("Start this server through checkpoint:browser or checkpoint:mock.");
}

const origin = `http://127.0.0.1:${port}`;
const store = createMockStore();
const files = new Map([
  ["/", ["index.html", "text/html"]],
  ["/src/style.css", ["src/style.css", "text/css"]],
  ["/src/app.js", ["src/app.js", "text/javascript"]],
  ["/src/title.js", ["src/title.js", "text/javascript"]],
  ["/src/browser-store.js", ["src/browser-store.js", "text/javascript"]],
  ["/src/api-store.js", ["src/api-store.js", "text/javascript"]],
]);

const server = createServer(async (incoming, outgoing) => {
  try {
    const url = new URL(incoming.url, origin);
    if (mode === "mock" && url.pathname.startsWith("/api/")) {
      const hasBody = incoming.method === "POST" || incoming.method === "PATCH";
      const response = await handleApi(new Request(new URL(url.pathname + url.search, origin), {
        method: incoming.method,
        headers: incoming.headers,
        ...(hasBody ? { body: Readable.toWeb(incoming), duplex: "half" } : {}),
      }), store);
      outgoing.writeHead(response.status, Object.fromEntries(response.headers));
      outgoing.end(Buffer.from(await response.arrayBuffer()));
      return;
    }

    const asset = files.get(url.pathname);
    if (!asset) {
      outgoing.writeHead(404).end("Not found");
      return;
    }
    if (incoming.method !== "GET" && incoming.method !== "HEAD") {
      outgoing.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
      return;
    }

    const [path, type] = asset;
    const content = await readFile(new URL(`../${path}`, import.meta.url), "utf8");
    outgoing.writeHead(200, { "Content-Type": `${type}; charset=utf-8`, "Cache-Control": "no-store" });
    outgoing.end(incoming.method === "HEAD" ? undefined : content.replace('data-checkpoint="api"', `data-checkpoint="${mode}"`));
  } catch {
    outgoing.writeHead(500).end("The local server could not complete the request.");
  }
});

server.listen(Number(port), "127.0.0.1", () => console.log(`${mode} checkpoint: ${origin}`));
