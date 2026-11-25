import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import { parseGallery } from '../../../lib/gallery';
import { getCms, saveCms } from '../../../lib/store';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const blocked = deny(request);
  if (blocked) return blocked;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'The gallery page could not be read.' }, { status: 400 });
  }
  const gallery = parseGallery(body);
  if (typeof gallery === 'string') return Response.json({ error: gallery }, { status: 400 });
  try {
    const cms = await getCms({ fresh: true });
    await saveCms({ ...cms, gallery });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : 'The gallery page could not be saved.';
    return Response.json({ error: message }, { status: 500 });
  }
  return Response.json({ ok: true });
};
