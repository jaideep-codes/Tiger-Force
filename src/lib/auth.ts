import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE = 'tf_desk';
const attempts = new Map<string, { count: number; reset: number }>();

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

export function clientKey(request: Request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
}

export function tooManyAttempts(key: string) {
  const now = Date.now();
  const row = attempts.get(key);
  if (!row || row.reset < now) return false;
  return row.count >= 8;
}

export function noteAttempt(key: string, ok: boolean) {
  const now = Date.now();
  const row = attempts.get(key);
  if (!row || row.reset < now) {
    attempts.set(key, { count: ok ? 0 : 1, reset: now + 15 * 60 * 1000 });
    return;
  }
  row.count = ok ? 0 : row.count + 1;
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
