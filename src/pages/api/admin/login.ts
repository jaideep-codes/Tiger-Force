import type { APIRoute } from 'astro';
import { checkPassword, clientKey, noteAttempt, sessionCookie, tooManyAttempts } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const key = `login:${clientKey(request)}`;
  if (tooManyAttempts(key)) {
    return Response.json({ error: 'Too many attempts. Wait a few minutes and try again.' }, { status: 429 });
  }
  let password = '';
  try {
    const body = await request.json();
    password = String(body?.password || '');
  } catch {
    password = '';
  }
  let ok = false;
  try {
    ok = checkPassword(password);
  } catch {
    return Response.json({ error: 'The desk password is not configured.' }, { status: 500 });
  }
  noteAttempt(key, ok);
  if (!ok) return Response.json({ error: 'That password is not right.' }, { status: 401 });
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'content-type': 'application/json', 'set-cookie': sessionCookie() },
  });
};
