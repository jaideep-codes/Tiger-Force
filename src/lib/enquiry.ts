export type EnquiryStatus = 'new' | 'called' | 'closed';
export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
};

const SERVICES = ['Security', 'Housekeeping', 'Manpower'] as const;

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** One service, or several separated by commas, always stored in the same order. */
function canonicalService(value: string): string | null {
  const parts = value.split(',').map((part) => part.trim()).filter(Boolean);
  if (!parts.length || parts.some((part) => !(SERVICES as readonly string[]).includes(part))) return null;
  return SERVICES.filter((service) => parts.includes(service)).join(', ');
}

export function parseEnquiry(input: unknown): Omit<Enquiry, 'id' | 'status' | 'createdAt'> | string {
  if (!input || typeof input !== 'object') return 'The enquiry is empty.';
  const body = input as Record<string, unknown>;
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim();
  const service = canonicalService(String(body.service || ''));
  const message = String(body.message || '').trim();
  if (!name || name.length > 80 || phone.replace(/\D/g, '').length < 8 || message.length < 2 || message.length > 2000) {
    return 'Enter your name, a phone number with at least 8 digits, and a message.';
  }
  if (email && !emailOk(email)) return 'Check the email address, or leave it empty.';
  if (!service) return 'Choose a service.';
  return { name, phone, email, service, message };
}
