import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(root, "dist");
const port = Number(process.env.PORT ?? 4173);

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".gif", "image/gif"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
]);

function sendFile(response, file, method) {
  const type = contentTypes.get(path.extname(file).toLowerCase()) ?? "application/octet-stream";
  response.writeHead(200, {
    "Content-Type": type,
    "Cache-Control": file.includes(`${path.sep}assets${path.sep}`) ? "public, max-age=31536000, immutable" : "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  });
  if (method === "HEAD") response.end();
  else createReadStream(file).pipe(response);
}

const server = createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url ?? "/", "http://localhost").pathname);
  } catch {
    response.writeHead(400).end("Bad request");
    return;
  }

  if (pathname === "/health") {
    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    response.end(JSON.stringify({ status: "ok" }));
    return;
  }

  const requestedFile = path.resolve(dist, `.${pathname}`);
  const insideDist = requestedFile === dist || requestedFile.startsWith(`${dist}${path.sep}`);
  if (!insideDist) {
    response.writeHead(400).end("Bad request");
    return;
  }

  if (existsSync(requestedFile) && statSync(requestedFile).isFile()) {
    sendFile(response, requestedFile, request.method);
    return;
  }

  if (path.extname(pathname)) {
    response.writeHead(404).end("Not found");
    return;
  }

  const indexFile = path.join(dist, "index.html");
  if (existsSync(indexFile)) sendFile(response, indexFile, request.method);
  else response.writeHead(503).end("Build output is not available");
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Creative Development Stand listening on 0.0.0.0:${port}`);
});
