import { getPrivateTriageMedia } from "./privateTriageMedia.functions";

export interface PrivateTriageMedia {
  url: string;
  path: string;
  isVideo: boolean;
}

/** Every retrieval verifies the current admin role on the server.
 * Object URLs refer only to bytes already downloaded in this browser; they
 * are not bearer links to private storage and never authorize another read.
 */
export async function loadPrivateTriageMedia(
  path: string,
  signal: AbortSignal,
): Promise<PrivateTriageMedia> {
  const response = await getPrivateTriageMedia({ data: { path }, signal });
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
  if (!response.ok) throw new Error("Não foi possível acessar esta mídia com sua autorização atual.");
  const data = await response.blob();
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
  return {
    url: URL.createObjectURL(data),
    path,
    isVideo: data.type.startsWith("video/") || /\.(mp4|mov|webm|m4v)$/i.test(path),
  };
}

export function releasePrivateTriageMedia(media: readonly PrivateTriageMedia[]) {
  media.forEach(({ url }) => URL.revokeObjectURL(url));
}