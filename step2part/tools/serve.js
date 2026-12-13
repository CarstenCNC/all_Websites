const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { allRedirects, isPublic } = require("./routes");

const root = path.resolve(__dirname, "..");
const port = process.argv[2] === undefined ? 4173 : Number(process.argv[2]);
const mime = {
  ".pdf": "application/pdf",
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".ico": "image/x-icon",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2"
};
require("../../scripts/terms.cjs").writeAssets(root);

const server = http.createServer((request, response) => {
  let pathname;
  let url;
  try {
    url = new URL(request.url, "http://localhost");
    pathname = decodeURIComponent(url.pathname);
  }
  catch (_) { response.writeHead(400).end("Bad request"); return; }
  const redirect = allRedirects[pathname];
  if (redirect) {
    response.writeHead(301, { Location: redirect + url.search }).end();
    return;
  }
  const notFound = () => {
    const file = pathname.startsWith("/en/") ? "en/404.html" : "404.html";
    response.writeHead(404, { "Content-Type": mime[".html"] });
    response.end(fs.readFileSync(path.join(root, file)));
  };
  let file = path.resolve(root, `.${pathname}`);
  if (file !== root && !file.startsWith(root + path.sep)) {
    response.writeHead(403).end("Forbidden");
    return;
  }
  if (file !== root && !isPublic(path.relative(root, file).split(path.sep).join("/"))) {
    notFound();
    return;
  }
  if (pathname.endsWith("/")) file = path.join(file, "index.html");
  fs.stat(file, (statError, stat) => {
    if (!statError && stat.isDirectory()) {
      if (!pathname.endsWith("/")) {
        response.writeHead(301, { Location: url.pathname + "/" + url.search }).end();
        return;
      }
      file = path.join(file, "index.html");
    }
    fs.readFile(file, (readError, body) => {
      if (readError) {
        notFound();
        return;
      }
      const type = mime[path.extname(file)] || "application/octet-stream";
      const headers = { "Content-Type": type, "Vary": "Accept-Encoding" };
      if (type === "application/pdf") headers["X-Robots-Tag"] = "noindex";
      if (/\bgzip\b/.test(request.headers["accept-encoding"] || "") && /^(text\/|application\/(javascript|json))/.test(type)) {
        headers["Content-Encoding"] = "gzip";
        body = zlib.gzipSync(body);
      }
      headers["Content-Length"] = body.length;
      response.writeHead(200, headers).end(body);
    });
  });
});
server.listen(port, "127.0.0.1", () => console.log(`Static server: http://127.0.0.1:${server.address().port}`));
