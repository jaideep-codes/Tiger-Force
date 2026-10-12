import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import { getCms, parsePosts, saveCms } from '../../../lib/store';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const blocked = deny(request);
  if (blocked) return blocked;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'The post list could not be read.' }, { status: 400 });
  }
  const posts = parsePosts((body as { posts?: unknown })?.posts);
  if (typeof posts === 'string') return Response.json({ error: posts }, { status: 400 });
  const cms = await getCms();
  await saveCms({ ...cms, posts });
  return Response.json({ ok: true });
};
