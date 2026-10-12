import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE = 'tf_desk';
const WINDOW = 15 * 60 * 1000;
const MAX_BUCKETS = 5000;
const buckets = new Map<string, { count: number; reset: number }>();

function secret() {
  const value = import.meta.env.ADMIN_SECRET || process.env.ADMIN_SECRET;
  if (!value) throw new Error('ADMIN_SECRET is not set');
  return value;
}

function expectedPassword() {
  const value = import.meta.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD;
  if (!value) throw new Error('ADMIN_PASSWORD is not set');
  return value;
}

export function checkPassword(input: string) {
  const expected = Buffer.from(expectedPassword());
  const given = Buffer.from(input);
  if (expected.length !== given.length) return false;
  return timingSafeEqual(expected, given);
}

function clientKey(request: Request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
}

function bucket(key: string) {
  const now = Date.now();
  let row = buckets.get(key);
  if (!row || row.reset < now) {
    if (buckets.size >= MAX_BUCKETS) {
      for (const [name, item] of buckets) if (item.reset < now) buckets.delete(name);
      while (buckets.size >= MAX_BUCKETS) buckets.delete(buckets.keys().next().value!);
    }
    row = { count: 0, reset: now + WINDOW };
    buckets.set(key, row);
  }
  return row;
}

// The client key comes from a header anyone can set, so the overall cap is what actually bounds abuse.
export function isLimited(scope: string, request: Request, perClient: number, overall: number) {
  return bucket(`${scope}:${clientKey(request)}`).count >= perClient || bucket(scope).count >= overall;
}

export function noteAttempt(scope: string, request: Request) {
  bucket(`${scope}:${clientKey(request)}`).count += 1;
  bucket(scope).count += 1;
}

export function clearClient(scope: string, request: Request) {
  buckets.delete(`${scope}:${clientKey(request)}`);
}

export function sessionCookie() {
  const exp = Date.now() + 12 * 60 * 60 * 1000;
  const sig = createHmac('sha256', secret()).update(String(exp)).digest('hex');
  const secure = import.meta.env.PROD ? '; Secure' : '';
  return `${COOKIE}=${exp}.${sig}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${12 * 60 * 60}${secure}`;
}

export function clearCookie() {
  return `${COOKIE}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0`;
}

export function isAuthed(request: Request) {
  try {
    const raw = request.headers.get('cookie') || '';
    const match = raw.match(/(?:^|;\s*)tf_desk=([^;]+)/);
    if (!match) return false;
    const [exp, sig] = decodeURIComponent(match[1]).split('.');
    if (!exp || !sig || Number(exp) < Date.now()) return false;
    const expected = createHmac('sha256', secret()).update(exp).digest('hex');
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length) return false;
    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export function deny(request: Request) {
  if (isAuthed(request)) return null;
  return Response.json({ error: 'Sign in again.' }, { status: 401 });
}
