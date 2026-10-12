import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import { getCms, parseContracts, saveCms } from '../../../lib/store';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const blocked = deny(request);
  if (blocked) return blocked;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'The client list could not be read.' }, { status: 400 });
  }
  const contracts = parseContracts((body as { contracts?: unknown })?.contracts);
  if (typeof contracts === 'string') return Response.json({ error: contracts }, { status: 400 });
  try {
    const cms = await getCms({ fresh: true });
    await saveCms({ ...cms, contracts });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : 'The client list could not be saved.';
    return Response.json({ error: message }, { status: 500 });
  }
  return Response.json({ ok: true });
};
