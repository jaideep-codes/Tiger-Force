import type { Enquiry } from './enquiry.ts';

export async function sendEnquiryEmail(item: Enquiry, fetchImpl: typeof fetch = fetch) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  if (!apiKey || !from) throw new Error('Email is not configured.');

  const to = process.env.ENQUIRY_TO || 'info@tigerforcegroup.com';
  const lines = [
    `Name: ${item.name}`,
    `Phone: ${item.phone}`,
    item.email ? `Email: ${item.email}` : '',
    `Service: ${item.service}`,
    '',
    item.message,
  ].filter((line) => line !== '');

  const response = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: item.email || undefined,
      subject: `${item.service} enquiry from ${item.name}`,
      text: lines.join('\n'),
    }),
  });
  if (!response.ok) throw new Error('The enquiry email could not be sent.');
}
