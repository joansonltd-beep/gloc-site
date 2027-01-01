import 'server-only';
import { get, head, put, BlobNotFoundError, BlobPreconditionFailedError } from '@vercel/blob';

export class Conflict extends Error {}

export async function readDocument<T>(path: string, initial: T) {
  for (let attempt = 0; attempt < 3; attempt++) {
    let before;
    try {
      before = await head(path);
    } catch (error) {
      if (error instanceof BlobNotFoundError) return { value: initial, etag: undefined };
      throw error;
    }
    if (!before.etag) throw Error('Storage version unavailable');

    // Use the storage API's version, not the download/CDN response validator.
    // Bracket the uncached download so its contents belong to that version.
    const result = await get(path, { access: 'private', useCache: false });
    if (!result) continue;
    if (result.statusCode !== 200 || !result.stream) throw Error('Storage unavailable');
    const value = await new Response(result.stream).json() as T;
    try {
      const after = await head(path);
      if (before.etag === after.etag) return { value, etag: before.etag };
    } catch (error) {
      if (!(error instanceof BlobNotFoundError)) throw error;
    }
  }
  throw new Conflict();
}

export async function writeDocument(path: string, value: unknown, etag?: string) {
  try {
    await put(path, JSON.stringify(value), {
      access: 'private',
      addRandomSuffix: false,
      contentType: 'application/json',
      cacheControlMaxAge: 60,
      ...(etag ? { allowOverwrite: true, ifMatch: etag } : { allowOverwrite: false }),
    });
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) throw new Conflict();
    throw error;
  }
}
