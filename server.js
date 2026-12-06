const path = require("node:path");
const express = require("express");
const compression = require("compression");

const app = express();
const publicDir = __dirname;

app.disable("x-powered-by");
app.use(compression());
app.use((req, res, next) => {
  const file = path.basename(req.path);
  const isHtml = req.path === "/" || req.path.endsWith(".html");
  const isVersioned = /[.-][a-f0-9]{8,}\./i.test(file) || /[?&]v=[\w.-]+/.test(req.originalUrl);

  if (isHtml) res.setHeader("Cache-Control", "no-cache");
  else if (isVersioned) res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  else res.setHeader("Cache-Control", "public, max-age=86400");
  next();
});

app.use(express.static(publicDir, { index: "index.html", fallthrough: true }));
app.get("/health", (_req, res) => res.status(200).send("ok"));
app.use((_req, res) => res.status(404).send("Not found"));

const port = Number(process.env.PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be set to a valid TCP port");
}
app.listen(port, "0.0.0.0", () => {
  console.log(`BrAVery landing listening on 0.0.0.0:${port}`);
});
