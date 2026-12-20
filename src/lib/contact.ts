export type Office = { label: string; line: string };
export const OFFICE_LIMIT = 12;
export type SiteContact = {
  name: string;
  email: string;
  emailAlt: string;
  phones: string[];
  whatsapp: string;
  offices: Office[];
};

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export function parseSite(input: unknown): SiteContact | string {
  if (!input || typeof input !== 'object') return 'Contact details are missing.';
  const body = input as Record<string, unknown>;
  const email = String(body.email || '').trim();
  const emailAlt = String(body.emailAlt || '').trim();
  if (!emailOk(email) || !emailOk(emailAlt)) return 'Enter two valid email addresses.';

  const phones = Array.isArray(body.phones) ? body.phones : [];
  const cleanPhones = phones.map((phone) => String(phone).trim()).filter(Boolean);
  if (cleanPhones.length < 1 || cleanPhones.length > 4) return 'Keep between 1 and 4 phone numbers.';
  if (cleanPhones.some((phone) => phone.replace(/\D/g, '').length < 8 || phone.length > 20)) {
    return 'Check each phone number.';
  }

  const whatsapp = String(body.whatsapp || '').trim();
  if (!whatsapp || whatsapp.replace(/\D/g, '').length < 8 || whatsapp.length > 20) {
    return 'Enter a WhatsApp number.';
  }

  const offices = Array.isArray(body.offices) ? body.offices : [];
  const cleanOffices = offices
    .map((office) => {
      const row = office as Record<string, unknown>;
      return { label: String(row?.label || '').trim(), line: String(row?.line || '').trim() };
    })
    .filter((office) => office.label || office.line);
  if (cleanOffices.length < 1 || cleanOffices.length > OFFICE_LIMIT) {
    return `Keep between 1 and ${OFFICE_LIMIT} offices.`;
  }
  if (cleanOffices.some((office) => !office.label || !office.line || office.label.length > 40 || office.line.length > 120)) {
    return 'Each office needs a short label and an address.';
  }

  return { name: 'Tiger Force Group', email, emailAlt, phones: cleanPhones, whatsapp, offices: cleanOffices };
}
