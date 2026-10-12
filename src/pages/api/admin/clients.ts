import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import { getCms, parseClientNames, saveCms } from '../../../lib/store';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const blocked = deny(request);
  if (blocked) return blocked;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'The partial client list could not be read.' }, { status: 400 });
  }
  const clients = parseClientNames((body as { clients?: unknown })?.clients);
  if (typeof clients === 'string') return Response.json({ error: clients }, { status: 400 });
  try {
    const cms = await getCms({ fresh: true });
    await saveCms({ ...cms, clients });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : 'The partial client list could not be saved.';
    return Response.json({ error: message }, { status: 500 });
  }
  return Response.json({ ok: true });
};
