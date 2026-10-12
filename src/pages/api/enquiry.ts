import type { APIRoute } from 'astro';
import { noteAttempt, tooManyAttempts, clientKey } from '../../lib/auth';
import { getEnquiries, parseEnquiry, saveEnquiries, type Enquiry } from '../../lib/store';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const key = `enquiry:${clientKey(request)}`;
  if (tooManyAttempts(key)) {
    return Response.json({ error: 'Too many enquiries from this connection. Call the office instead.' }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'The enquiry could not be read.' }, { status: 400 });
  }
  const parsed = parseEnquiry(body);
  if (typeof parsed === 'string') {
    noteAttempt(key, false);
    return Response.json({ error: parsed }, { status: 400 });
  }
  const item: Enquiry = {
    ...parsed,
    id: crypto.randomUUID(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  const items = await getEnquiries();
  items.unshift(item);
  await saveEnquiries(items.slice(0, 500));
  noteAttempt(key, true);
  return Response.json({ ok: true });
};
