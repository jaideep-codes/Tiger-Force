import type { APIRoute } from 'astro';
import { isLimited, noteAttempt } from '../../lib/auth';
import { getEnquiries, parseEnquiry, saveEnquiries, type Enquiry } from '../../lib/store';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  if (isLimited('enquiry', request, 8, 60)) {
    return Response.json({ error: 'Too many enquiries right now. Call the office instead.' }, { status: 429 });
  }
  noteAttempt('enquiry', request);
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'The enquiry could not be read.' }, { status: 400 });
  }
  const parsed = parseEnquiry(body);
  if (typeof parsed === 'string') return Response.json({ error: parsed }, { status: 400 });
  const item: Enquiry = {
    ...parsed,
    id: crypto.randomUUID(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  const items = await getEnquiries();
  items.unshift(item);
  await saveEnquiries(items.slice(0, 500));
  return Response.json({ ok: true });
};
