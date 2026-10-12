import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import { getEnquiries, saveEnquiries, type EnquiryStatus } from '../../../lib/store';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const blocked = deny(request);
  if (blocked) return blocked;
  let body: { id?: string; status?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'That update could not be read.' }, { status: 400 });
  }
  const id = String(body.id || '');
  const status = String(body.status || '');
  const items = await getEnquiries();
  const next = items.filter((item) => item.id !== id || status !== 'delete');
  if (status !== 'delete') {
    if (!['new', 'called', 'closed'].includes(status)) {
      return Response.json({ error: 'Choose a status.' }, { status: 400 });
    }
    const found = next.find((item) => item.id === id);
    if (!found) return Response.json({ error: 'That enquiry is no longer here.' }, { status: 404 });
    found.status = status as EnquiryStatus;
  }
  try {
    await saveEnquiries(next);
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : 'That enquiry could not be updated.';
    return Response.json({ error: message }, { status: 500 });
  }
  return Response.json({ ok: true });
};
