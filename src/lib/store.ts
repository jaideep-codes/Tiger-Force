import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import shipped from '../data/cms.json';
import { defaultWhatsapp, whatsappDisplay, whatsappLink } from '../data/site.ts';
import { defaultClients, parseClients, type ClientsContent } from './clients';
import { type SiteContact } from './contact';
import { defaultDocuments, parseDocuments, type DocumentsContent } from './documents';
import { defaultGallery, parseGallery, type GalleryContent } from './gallery';
import { remoteKv, type KeyValue } from './kv';
import type { Enquiry } from './enquiry';

export type { Enquiry, EnquiryStatus } from './enquiry';
export { parseEnquiry } from './enquiry';
export { OFFICE_LIMIT, parseSite, type Office, type SiteContact } from './contact';

export type Post = { count: number; name: string; role: string; place: string };
export type Cms = {
  site: SiteContact;
  posts: Post[];
  clients?: ClientsContent;
  documents?: DocumentsContent;
  gallery?: GalleryContent;
};

const fallback = shipped as Cms;

function siteOf(site: SiteContact | undefined): SiteContact | null {
  if (!site || typeof site !== 'object') return null;
  const whatsapp = String(site.whatsapp || fallback.site.whatsapp || defaultWhatsapp).trim();
  return {
    name: site.name || 'Tiger Force Group',
    email: site.email,
    emailAlt: site.emailAlt,
    phones: Array.isArray(site.phones) ? site.phones : [],
    whatsapp: whatsapp || defaultWhatsapp,
    offices: Array.isArray(site.offices) ? site.offices : [],
  };
}

function complete(data: Partial<Cms> | null): Cms | null {
  const site = siteOf(data?.site);
  if (!site || !Array.isArray(data?.posts)) return null;
  const cms: Cms = {
    site,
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
  const whatsapp = site.whatsapp || defaultWhatsapp;
  return {
    ...site,
    whatsapp,
    whatsappDisplay: whatsappDisplay(whatsapp),
    whatsappHref: whatsappLink(whatsapp),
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

