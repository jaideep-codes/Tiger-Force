import type { APIRoute } from 'astro';
import { clearCookie } from '../../../lib/auth';

export const prerender = false;

export const POST: APIRoute = async () =>
  new Response(JSON.stringify({ ok: true }), {
    headers: { 'content-type': 'application/json', 'set-cookie': clearCookie() },
  });
