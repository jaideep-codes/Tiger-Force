import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import shipped from '../data/cms.json';
import { defaultClients, parseClients, type ClientsContent } from './clients';
import { defaultDocuments, parseDocuments, type DocumentsContent } from './documents';
import { defaultGallery, parseGallery, type GalleryContent } from './gallery';
import { remoteKv, type KeyValue } from './kv';
import type { Enquiry } from './enquiry';

export type { Enquiry, EnquiryStatus } from './enquiry';
export { parseEnquiry } from './enquiry';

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
  clients?: ClientsContent;
  documents?: DocumentsContent;
  gallery?: GalleryContent;
};

const fallback = shipped as Cms;

function complete(data: Partial<Cms> | null): Cms | null {
  if (!data?.site || !Array.isArray(data.posts)) return null;
  const cms: Cms = {
    site: data.site,
    posts: data.posts,
  };
  if (data.clients && typeof data.clients === 'object') cms.clients = data.clients;
  if (data.documents && typeof data.documents === 'object' && !Array.isArray(data.documents)) cms.documents = data.documents;
  if (data.gallery && typeof data.gallery === 'object' && !Array.isArray(data.gallery)) cms.gallery = data.gallery;
  return cms;
}

const cmsPath = join(process.cwd(), 'src/data/cms.json');
const enquiryPath = join(process.cwd(), 'data/enquiries.json');
export const CMS_KEY = 'tf:cms';
export const ENQUIRY_KEY = 'tf:enquiries';

function fileValue(path: string): KeyValue {
  return {
    async get() {
      try {
        return await readFile(path, 'utf8');
      } catch {
        return null;
      }
    },
    async set(_key, value) {
      await writeJson(path, JSON.parse(value) as unknown);
    },
  };
}

function readOnlyKv(): KeyValue {
  return {
    async get() {
      return null;
    },
    async set() {
      throw new Error('Set DATABASE_URL to save data on Vercel.');
    },
  };
}

export function cmsStore(): KeyValue {
  return remoteKv() ?? (process.env.VERCEL ? readOnlyKv() : fileValue(cmsPath));
}

export function enquiryStore(): KeyValue {
  return remoteKv() ?? (process.env.VERCEL ? readOnlyKv() : fileValue(enquiryPath));
}

async function writeJson(path: string, data: unknown) {
  await mkdir(dirname(path), { recursive: true });
  const tmp = `${path}.${process.pid}.tmp`;
  await writeFile(tmp, `${JSON.stringify(data, null, 2)}\n`);
  await rename(tmp, path);
}

async function loadCms(): Promise<Cms> {
  try {
    const raw = await cmsStore().get(CMS_KEY);
    const data = raw ? complete(JSON.parse(raw)) : null;
    if (data) return data;
  } catch {
    /* Use the copy shipped with the site. */
  }
  try {
    return complete(JSON.parse(await readFile(cmsPath, 'utf8'))) ?? fallback;
  } catch {
    return fallback;
  }
}

const CMS_TTL = 30_000;
let cached: { at: number; value: Promise<Cms> } | null = null;

export async function getCms({ fresh = false } = {}): Promise<Cms> {
  if (!fresh && cached && Date.now() - cached.at < CMS_TTL) return cached.value;
  const value = loadCms();
  cached = { at: Date.now(), value };
  return value;
}

export async function saveCms(data: Cms) {
  await cmsStore().set(CMS_KEY, JSON.stringify(data));
  cached = { at: Date.now(), value: Promise.resolve(data) };
}

export async function getClients(cms?: Cms): Promise<ClientsContent> {
  const data = cms ?? (await getCms());
  if (!data.clients) return defaultClients();
  const parsed = parseClients(data.clients);
  return typeof parsed === 'string' ? defaultClients() : parsed;
}

async function shippedDocuments(): Promise<DocumentsContent | null> {
  try {
    const raw = JSON.parse(await readFile(cmsPath, 'utf8')) as { documents?: unknown };
    if (raw.documents) {
      const parsed = parseDocuments(raw.documents);
      if (typeof parsed !== 'string') return parsed;
    }
  } catch {
    /* Use the copy imported with the site. */
  }
  if (!fallback.documents) return null;
  const parsed = parseDocuments(fallback.documents);
  return typeof parsed === 'string' ? null : parsed;
}

export async function getDocuments(cms?: Cms): Promise<DocumentsContent> {
  // The public page follows the documents committed with the site. The database
  // copy is only for the admin editor, which passes that copy in.
  if (!cms) {
    const shippedDocs = await shippedDocuments();
    if (shippedDocs) return shippedDocs;
  }
  const data = cms ?? (await getCms());
  if (!data.documents) return defaultDocuments();
  const parsed = parseDocuments(data.documents);
  return typeof parsed === 'string' ? defaultDocuments() : parsed;
}

export async function getGallery(cms?: Cms): Promise<GalleryContent> {
  const data = cms ?? (await getCms());
  if (!data.gallery) return defaultGallery();
  const parsed = parseGallery(data.gallery);
  if (typeof parsed === 'string') return defaultGallery();
  const repeated = parsed.photos.filter((photo) => photo.label === 'At attention').length;
  if (repeated > 1) return defaultGallery();
  return parsed;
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
    const raw = await enquiryStore().get(ENQUIRY_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw) as Enquiry[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function saveEnquiries(items: Enquiry[]) {
  await enquiryStore().set(ENQUIRY_KEY, JSON.stringify(items));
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
  if (cleanOffices.length < 1 || cleanOffices.length > 6) return 'Keep between 1 and 6 offices.';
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

