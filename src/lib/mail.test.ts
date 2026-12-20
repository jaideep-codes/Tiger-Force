import assert from 'node:assert/strict';
import test from 'node:test';
import { sendEnquiryEmail, type MailMessage } from './mail.ts';

const enquiry = {
  id: 'enq-1',
  name: 'Asha Verma',
  phone: '9810012345',
  email: 'asha@example.com',
  service: 'Security',
  message: 'Gate at a Noida office, 12 guards.',
  status: 'new' as const,
  createdAt: '2026-12-20T00:00:00.000Z',
};

const keys = ['SMTP_USER', 'SMTP_PASS', 'ENQUIRY_FROM', 'ENQUIRY_TO'] as const;

function withEnv(values: Partial<Record<(typeof keys)[number], string>>, run: () => Promise<void>) {
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  for (const key of keys) {
    const value = values[key];
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  return run().finally(() => {
    for (const key of keys) {
      const value = previous[key];
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
}

test('refuses to send when SMTP is not configured', async () => {
  await withEnv({}, async () => {
    await assert.rejects(() => sendEnquiryEmail(enquiry), { message: 'Email is not configured.' });
  });
});

test('sends the enquiry through SMTP with from, to, and reply-to', async () => {
  await withEnv(
    {
      SMTP_USER: 'info@tigerforcegroup.com',
      SMTP_PASS: 'mailbox-password',
      ENQUIRY_FROM: 'Tiger Force <info@tigerforcegroup.com>',
      ENQUIRY_TO: 'info@tigerforcegroup.com',
    },
    async () => {
      let sent: MailMessage | undefined;
      await sendEnquiryEmail(enquiry, async (message) => {
        sent = message;
      });
      assert.deepEqual(sent, {
        from: 'Tiger Force <info@tigerforcegroup.com>',
        to: 'info@tigerforcegroup.com',
        replyTo: 'asha@example.com',
        subject: 'Security enquiry from Asha Verma',
        text: [
          'Name: Asha Verma',
          'Phone: 9810012345',
          'Email: asha@example.com',
          'Service: Security',
          '',
          'Gate at a Noida office, 12 guards.',
        ].join('\n'),
      });
    },
  );
});

test('omits reply-to when the visitor left email empty', async () => {
  await withEnv(
    {
      SMTP_USER: 'info@tigerforcegroup.com',
      SMTP_PASS: 'mailbox-password',
      ENQUIRY_FROM: 'Tiger Force <info@tigerforcegroup.com>',
    },
    async () => {
      let sent: MailMessage | undefined;
      await sendEnquiryEmail({ ...enquiry, email: '' }, async (message) => {
        sent = message;
      });
      assert.equal(sent?.to, 'info@tigerforcegroup.com');
      assert.equal(sent?.replyTo, undefined);
      assert.equal(sent?.text.includes('Email:'), false);
    },
  );
});
