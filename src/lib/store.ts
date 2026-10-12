import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import fallback from '../data/cms.json';

export type Office = { label: string; line: string };
export type Post = { count: number; name: string; role: string; place: string };
export type Cms = {
  site: {
    name: string;
    email: string;
    emailAlt: string;
    phones: string[];
    offices: Office[];
  };
  posts: Post[];
};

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

const cmsPath = join(process.cwd(), 'src/data/cms.json');
const enquiryPath = join(process.cwd(), 'data/enquiries.json');

async function writeJson(path: string, data: unknown) {
  await mkdir(dirname(path), { recursive: true });
  const tmp = `${path}.${process.pid}.tmp`;
  await writeFile(tmp, `${JSON.stringify(data, null, 2)}\n`);
  await rename(tmp, path);
}

export async function getCms(): Promise<Cms> {
  try {
    const raw = await readFile(cmsPath, 'utf8');
    const data = JSON.parse(raw) as Cms;
    if (!data?.site || !Array.isArray(data.posts)) return fallback;
    return data;
  } catch {
    return fallback;
  }
}

export async function saveCms(data: Cms) {
  await writeJson(cmsPath, data);
}

export async function getSite() {
  const { site } = await getCms();
  return {
    ...site,
    phoneDisplay: site.phones.slice(0, 2).join(' · '),
    websites: ['www.tigerforcegroup.com', 'www.tigerforcesecurity.co'],
  };
}

export async function getEnquiries(): Promise<Enquiry[]> {
  try {
    const raw = await readFile(enquiryPath, 'utf8');
    const data = JSON.parse(raw) as Enquiry[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function saveEnquiries(items: Enquiry[]) {
  await writeJson(enquiryPath, items);
}

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export function parseSite(input: unknown): Cms['site'] | string {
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

  const offices = Array.isArray(body.offices) ? body.offices : [];
  const cleanOffices = offices
    .map((office) => {
      const row = office as Record<string, unknown>;
      return { label: String(row?.label || '').trim(), line: String(row?.line || '').trim() };
    })
    .filter((office) => office.label || office.line);
  if (cleanOffices.length < 1 || cleanOffices.length > 4) return 'Keep between 1 and 4 offices.';
  if (cleanOffices.some((office) => !office.label || !office.line || office.label.length > 40 || office.line.length > 120)) {
    return 'Each office needs a short label and an address.';
  }

  return { name: 'Tiger Force Group', email, emailAlt, phones: cleanPhones, offices: cleanOffices };
}

export function parsePosts(input: unknown): Post[] | string {
  if (!Array.isArray(input)) return 'Posts are missing.';
  if (input.length > 40) return 'Keep the list to 40 posts.';
  const posts: Post[] = [];
  for (const item of input) {
    const row = item as Record<string, unknown>;
    const count = Number(row?.count);
    const name = String(row?.name || '').trim();
    const role = String(row?.role || '').trim();
    const place = String(row?.place || '').trim();
    if (!Number.isInteger(count) || count < 0 || count > 100000) return 'Each post needs a whole number of people.';
    if (!name || !role || !place || name.length > 120 || role.length > 80 || place.length > 80) {
      return 'Each post needs a name, a role and a place.';
    }
    posts.push({ count, name, role, place });
  }
  return posts;
}

export function parseEnquiry(input: unknown): Omit<Enquiry, 'id' | 'status' | 'createdAt'> | string {
  if (!input || typeof input !== 'object') return 'The enquiry is empty.';
  const body = input as Record<string, unknown>;
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim();
  const service = String(body.service || '').trim();
  const message = String(body.message || '').trim();
  if (!name || name.length > 80 || phone.replace(/\D/g, '').length < 8 || message.length < 2 || message.length > 2000) {
    return 'Enter your name, a phone number with at least 8 digits, and a message.';
  }
  if (email && !emailOk(email)) return 'Check the email address, or leave it empty.';
  if (!['Security', 'Housekeeping', 'Manpower'].includes(service)) return 'Choose a service.';
  return { name, phone, email, service, message };
}
