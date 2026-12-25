export class BodyTooLargeError extends Error {}

/** Reads a body and stops as soon as it passes the limit, whatever `content-length` claimed. */
export async function readLimited(source: Request | Response, maxBytes: number): Promise<Uint8Array> {
  if (Number(source.headers.get("content-length") ?? "0") > maxBytes) {
    throw new BodyTooLargeError();
  }
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = source.body?.getReader();
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      throw new BodyTooLargeError();
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}
