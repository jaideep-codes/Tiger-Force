import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import { parseSite } from '../../../lib/contact';
import { getCms, saveCms } from '../../../lib/store';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const blocked = deny(request);
  if (blocked) return blocked;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Contact details could not be read.' }, { status: 400 });
  }
  const site = parseSite(body);
  if (typeof site === 'string') return Response.json({ error: site }, { status: 400 });
  try {
    const cms = await getCms({ fresh: true });
    await saveCms({ ...cms, site });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : 'Contact details could not be saved.';
    return Response.json({ error: message }, { status: 500 });
  }
  return Response.json({ ok: true });
};
