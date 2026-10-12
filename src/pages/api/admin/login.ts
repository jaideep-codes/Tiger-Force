import type { APIRoute } from 'astro';
import { checkPassword, clearClient, isLimited, noteAttempt, sessionCookie } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (isLimited('login', request, 8, 40)) {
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
  if (!ok) {
    noteAttempt('login', request);
    return Response.json({ error: 'That password is not right.' }, { status: 401 });
  }
  clearClient('login', request);
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'content-type': 'application/json', 'set-cookie': sessionCookie() },
  });
};
