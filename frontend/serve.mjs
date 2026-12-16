import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
const port = Number(process.env.PORT || 8191);
const files = new Map([
  ["/", "text/html"], ["/index.html", "text/html"],
  ["/store.js", "text/javascript"], ["/watch.js", "text/javascript"],
  ["/style.css", "text/css"]
]);
createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  if (!files.has(path)) return res.writeHead(404).end();
  try {
    const data = await readFile(new URL("./dist" + (path === "/" ? "/index.html" : path), import.meta.url));
    res.writeHead(200, {"Content-Type": files.get(path) + "; charset=utf-8"}).end(data);
  } catch {
    res.writeHead(500).end("Run pnpm build first.");
  }
}).listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port));
