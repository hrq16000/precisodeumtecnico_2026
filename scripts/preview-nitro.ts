import { Buffer } from "node:buffer";
import { brotliCompressSync, constants as zlibConstants, gzipSync } from "node:zlib";
import { resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { resolveClientOutputDir } from "./lib/build-output";

const publicDir = resolveClientOutputDir();
const { default: worker } = await import(pathToFileURL(resolve(publicDir, "../server/index.mjs")).href);
const portIndex = process.argv.indexOf("--port");
const port = portIndex < 0 ? 4173 : Number(process.argv[portIndex + 1]);

function acceptsEncoding(header: string, encoding: "br" | "gzip"): boolean {
  return header.split(",").some((entry) => {
    const [name, ...parameters] = entry.trim().split(";");
    if (name?.toLowerCase() !== encoding) return false;
    const quality = parameters.map((value) => value.trim()).find((value) => value.startsWith("q="));
    return !quality || Number(quality.slice(2)) > 0;
  });
}

function addVaryEncoding(headers: Headers): void {
  const current = headers.get("vary");
  if (current === "*") return;
  const values = (current ?? "").split(",").map((value) => value.trim()).filter(Boolean);
  if (!values.some((value) => value.toLowerCase() === "accept-encoding")) {
    values.push("Accept-Encoding");
    headers.set("vary", values.join(", "));
  }
}

async function compressResponse(request: Request, response: Response): Promise<Response> {
  if (
    request.method === "HEAD" ||
    response.status !== 200 ||
    !response.body ||
    response.headers.has("content-encoding") ||
    response.headers.has("content-range") ||
    request.headers.has("range")
  ) {
    return response;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!/^(text\/|application\/(?:javascript|json|xml|[^;]+\+json)|image\/svg\+xml)/i.test(contentType)) {
    return response;
  }

  const accepted = request.headers.get("accept-encoding") ?? "";
  const encoding = acceptsEncoding(accepted, "br") ? "br" : acceptsEncoding(accepted, "gzip") ? "gzip" : null;
  if (!encoding) return response;

  const headers = new Headers(response.headers);
  addVaryEncoding(headers);
  headers.delete("content-length");
  headers.delete("etag");

  const bytes = Buffer.from(await response.arrayBuffer());
  const compressed = encoding === "br"
    ? brotliCompressSync(bytes, { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 4 } })
    : gzipSync(bytes, { level: 6 });

  headers.set("content-encoding", encoding);
  return new Response(compressed, { status: response.status, statusText: response.statusText, headers });
}

Bun.serve({
  hostname: "localhost",
  port,
  async fetch(request) {
    if (request.method === "GET" || request.method === "HEAD") {
      const pathname = decodeURIComponent(new URL(request.url).pathname);
      const path = resolve(publicDir, "." + pathname);
      if (path.startsWith(publicDir + sep)) {
        const file = Bun.file(path);
        if (await file.exists()) {
          const response = request.method === "HEAD"
            ? new Response(null, { headers: { "Content-Type": file.type } })
            : new Response(await file.arrayBuffer(), { headers: { "Content-Type": file.type } });
          return compressResponse(request, response);
        }
      }
    }

    const response = await worker.fetch(request, {}, { waitUntil() {} });
    return compressResponse(request, response);
  },
});
