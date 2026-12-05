import 'server-only';
import { createHash } from 'node:crypto';
import { readDocument, writeDocument, Conflict } from './storage';

// Fixed-window request limiter backed by the same private Blob storage the
// dashboard login uses. Returns true while the caller is within budget (and
// records the attempt), false once the window is spent. It fails open on
// storage trouble or write contention, so a real visitor's hand-off is never
// blocked by the limiter itself; it only turns a genuine flood away.
export async function withinRateLimit(
  bucket: string,
  request: Request,
  limit: number,
  windowMs: number,
): Promise<boolean> {
  const ip = (request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  const hash = createHash('sha256').update(ip).digest('hex');
  const path = `rate-limits/${bucket}/${hash}.json`;
  try {
    for (let retry = 0; retry < 3; retry++) {
      const { value, etag } = await readDocument(path, { count: 0, until: 0 });
      const now = Date.now();
      const window = value.until > now ? value : { count: 0, until: now + windowMs };
      if (window.count >= limit) return false;
      try {
        await writeDocument(path, { ...window, count: window.count + 1 }, etag);
        return true;
      } catch (error) {
        if (!(error instanceof Conflict)) throw error;
      }
    }
    return true;
  } catch {
    return true;
  }
}
