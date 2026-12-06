import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".md": "text/markdown; charset=utf-8",
};

const server = createServer(async (req, res) => {
  const path: string = req.url === "/" ? "/index.html" : (req.url ?? "/index.html");
  const file: string = join(root, decodeURIComponent(path));
  try {
    const data: Buffer = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
});

const port: number = Number(process.env.PORT ?? 3000);
server.listen(port, () => {
  console.log(`Anagram Rush live at http://localhost:${port}/`);
});
