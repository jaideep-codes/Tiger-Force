import type { APIRoute } from 'astro';
import { isLimited, noteAttempt } from '../../lib/auth';
import { acceptEnquiry } from '../../lib/delivery';
import { sendEnquiryEmail } from '../../lib/mail';
import { enquiryStore } from '../../lib/store';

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
  const result = await acceptEnquiry(body, { kv: enquiryStore(), email: sendEnquiryEmail });
  if (!result.ok) {
    const status = result.error.startsWith('The enquiry could not be saved') ? 503 : 400;
    return Response.json({ error: result.error }, { status });
  }
  return Response.json({ ok: true });
};
