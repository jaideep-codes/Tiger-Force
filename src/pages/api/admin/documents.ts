import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import { parseDocuments } from '../../../lib/documents';
import { getCms, saveCms } from '../../../lib/store';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const blocked = deny(request);
  if (blocked) return blocked;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'The documents page could not be read.' }, { status: 400 });
  }
  const documents = parseDocuments(body);
  if (typeof documents === 'string') return Response.json({ error: documents }, { status: 400 });
  try {
    const cms = await getCms({ fresh: true });
    await saveCms({ ...cms, documents });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : 'The documents page could not be saved.';
    return Response.json({ error: message }, { status: 500 });
  }
  return Response.json({ ok: true });
};
