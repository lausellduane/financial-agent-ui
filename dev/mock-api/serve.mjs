// Runs the mock API on your own computer, with plain Node.
//
//   node dev/mock-api/serve.mjs            the mock alone, for `npm run web`
//   node dev/mock-api/serve.mjs --dist     the exported app and the mock on one
//                                          origin, as the real server serves them
//
// PORT sets the port (8788 for the mock alone, 8787 with --dist).
import { createReadStream, existsSync, statSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mock from "./index.js";

const withDist = process.argv.includes("--dist");
const port = Number(process.env.PORT ?? (withDist ? 8787 : 8788));
const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../dist");

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".woff2": "font/woff2",
  ".map": "application/json",
};

// `npm run web` serves the app from another localhost port, so the mock alone
// answers cross-origin requests from localhost, with credentials.
function corsHeaders(req) {
  const origin = req.headers.origin ?? "";
  if (withDist || !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    Vary: "Origin",
  };
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return Buffer.concat(chunks);
}

async function api(req, res) {
  const cors = corsHeaders(req);
  if (req.method === "OPTIONS") {
    res.writeHead(204, cors).end();
    return;
  }
  const hasBody = req.method !== "GET" && req.method !== "HEAD";
  const headers = new Headers();
  for (const [name, value] of Object.entries(req.headers)) {
    if (typeof value === "string") headers.set(name, value);
  }
  const request = new Request(`http://${req.headers.host}${req.url}`, {
    method: req.method,
    headers,
    ...(hasBody ? { body: await readBody(req) } : {}),
  });
  const response = await mock.fetch(request);
  const out = { ...cors };
  response.headers.forEach((value, name) => {
    out[name] = value;
  });
  res.writeHead(response.status, out);
  res.end(Buffer.from(await response.arrayBuffer()));
}

function file(res, target) {
  res.writeHead(200, { "Content-Type": TYPES[path.extname(target)] ?? "application/octet-stream" });
  createReadStream(target).pipe(res);
}

function page(req, res) {
  const pathname = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const target = path.join(dist, path.normalize(pathname));
  // Nothing outside dist/ is ever served.
  if (target !== dist && !target.startsWith(dist + path.sep)) {
    res.writeHead(403).end();
    return;
  }
  if (existsSync(target) && statSync(target).isFile()) {
    file(res, target);
    return;
  }
  // Any other path is the app, as on the real server.
  file(res, path.join(dist, "index.html"));
}

if (withDist && !existsSync(path.join(dist, "index.html"))) {
  console.error("dist/ is missing. Run: npm run export:web");
  process.exit(1);
}

http
  .createServer((req, res) => {
    const isApi = req.url === "/api" || (req.url ?? "").startsWith("/api/");
    const handled = isApi
      ? api(req, res)
      : withDist
        ? Promise.resolve(page(req, res))
        : Promise.resolve(res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found"));
    handled.catch((error) => {
      console.error(error);
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
  })
  .listen(port, "127.0.0.1", () => {
    console.log(
      withDist
        ? `App and mock API on http://127.0.0.1:${port}`
        : `Mock API on http://127.0.0.1:${port}`,
    );
  });
