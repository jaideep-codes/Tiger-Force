import nodemailer from 'nodemailer';
import type { Enquiry } from './enquiry.ts';

export type MailMessage = {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
};

export type SendMail = (message: MailMessage) => Promise<void>;

function smtpPort() {
  const port = Number(process.env.SMTP_PORT || 465);
  return Number.isInteger(port) && port > 0 ? port : 465;
}

function smtpSecure(port: number) {
  if (process.env.SMTP_SECURE === 'true') return true;
  if (process.env.SMTP_SECURE === 'false') return false;
  return port === 465;
}

async function sendWithSmtp(message: MailMessage) {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) throw new Error('Email is not configured.');

  const port = smtpPort();
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST?.trim() || 'smtpout.secureserver.net',
    port,
    secure: smtpSecure(port),
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: message.from,
    to: message.to,
    replyTo: message.replyTo,
    subject: message.subject,
    text: message.text,
  });
}

export async function sendEnquiryEmail(item: Enquiry, sendMail: SendMail = sendWithSmtp) {
  const from = process.env.ENQUIRY_FROM?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!from || !user || !pass) throw new Error('Email is not configured.');

  const to = process.env.ENQUIRY_TO?.trim() || 'info@tigerforcegroup.com';
  const lines = [
    `Name: ${item.name}`,
    `Phone: ${item.phone}`,
    item.email ? `Email: ${item.email}` : null,
    `Service: ${item.service}`,
    '',
    item.message,
  ].filter((line) => line !== null);

  try {
    await sendMail({
      from,
      to,
      replyTo: item.email || undefined,
      subject: `${item.service} enquiry from ${item.name}`,
      text: lines.join('\n'),
    });
  } catch (reason) {
    if (reason instanceof Error && reason.message === 'Email is not configured.') throw reason;
    throw new Error('The enquiry email could not be sent.');
  }
}
