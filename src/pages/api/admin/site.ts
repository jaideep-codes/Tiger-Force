import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import { getCms, parseSite, saveCms } from '../../../lib/store';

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
  const cms = await getCms();
  await saveCms({ ...cms, site });
  return Response.json({ ok: true });
};
