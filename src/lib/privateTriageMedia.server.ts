interface MediaAccess {
  isAdmin: () => Promise<boolean>;
  download: (path: string, signal: AbortSignal, nonce: string) => Promise<Blob | null>;
}

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "CDN-Cache-Control": "no-store",
  "Vary": "Authorization",
};

/** Authorize every request before touching storage. Never return storage URLs. */
export async function privateMediaResponse(access: MediaAccess, path: string, signal: AbortSignal) {
  if (!await access.isAdmin()) {
    return new Response("Acesso não autorizado.", { status: 403, headers: PRIVATE_HEADERS });
  }
  // Bypass upstream object caches; a previous authorized read may be cached
  // even when the browser requests no-store. This nonce stays server-side.
  const blob = await access.download(path, signal, crypto.randomUUID());
  if (!blob) return new Response("Mídia indisponível.", { status: 404, headers: PRIVATE_HEADERS });
  return new Response(blob, {
    headers: { ...PRIVATE_HEADERS, "Content-Type": blob.type || "application/octet-stream" },
  });
}