// Serves out/ the way Cloudflare Workers static assets does with wrangler.jsonc's settings, so
// the end-to-end tests see the same pages and headers as visitors: html_handling
// "drop-trailing-slash", not_found_handling "404-page", and out/_headers (lib/headers.ts).
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { headersFor, parseHeaders } from "../lib/headers.ts";

const root = new URL("../out/", import.meta.url).pathname;
const port = Number(process.env.PORT ?? 14000);
const rules = parseHeaders(readFileSync(join(root, "_headers"), "utf8"));
// Cloudflare reads these files as configuration and doesn't serve them.
const NOT_SERVED = new Set(["/_headers", "/_redirects"]);
const TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

function file(path: string): string | undefined {
  const full = normalize(join(root, path));
  if (!full.startsWith(root) || NOT_SERVED.has(path)) return undefined;
  return existsSync(full) && statSync(full).isFile() ? full : undefined;
}

/** The HTML file for a page address, as html_handling finds it. */
function page(path: string): string | undefined {
  return path === "/" ? file("/index.html") : (file(`${path}.html`) ?? file(`${path}/index.html`));
}

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost");
  const path = decodeURIComponent(url.pathname);
  const send = (status: number, body: Buffer | string, type: string, extra: Record<string, string> = {}) => {
    const headers = headersFor(rules, path);
    res.writeHead(status, { "Content-Type": type, ...Object.fromEntries(headers), ...extra });
    res.end(req.method === "HEAD" ? undefined : body);
  };
  // drop-trailing-slash: /privacy/ and /privacy.html redirect to /privacy.
  const redirectTo =
    path !== "/" && path.endsWith("/") && page(path.slice(0, -1))
      ? path.slice(0, -1)
      : path.endsWith("/index.html") && file(path)
        ? path.slice(0, -"index.html".length) || "/"
        : path.endsWith(".html") && file(path)
          ? path.slice(0, -".html".length)
          : undefined;
  if (redirectTo !== undefined) return send(307, "", "text/plain", { Location: `${redirectTo}${url.search}` });
  const found = (path.endsWith(".html") ? undefined : file(path)) ?? page(path);
  if (found) return send(200, readFileSync(found), TYPES[extname(found)] ?? "application/octet-stream");
  return send(404, readFileSync(join(root, "404.html")), TYPES[".html"] ?? "text/html");
}).listen(port, "127.0.0.1", () => console.log(`out/ on http://127.0.0.1:${port}`));
