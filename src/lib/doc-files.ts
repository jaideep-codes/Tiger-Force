import { randomBytes } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { remoteKv, type KeyValue } from './kv.ts';
import { imageType } from './logos.ts';

// Stay under Vercel's 4.5 MB request limit, with room for the multipart wrapper.
export const PDF_LIMIT = 4 * 1024 * 1024;
export const COVER_LIMIT = 2 * 1024 * 1024;
export const PDF_SIZE_ERROR = 'Use a PDF under 4 MB.';
export const PDF_TYPE_ERROR = 'Use a PDF file.';
export const COVER_SIZE_ERROR = 'Use a cover image under 2 MB.';
export const COVER_TYPE_ERROR = 'Use a JPEG, PNG or WebP image.';

const docDir = join(process.cwd(), 'data/docs');

export function isPdf(bytes: Uint8Array) {
  return (
    bytes.length >= 5 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  );
}

function unavailable(message: string): KeyValue {
  return {
    async get() {
      return null;
    },
    async set() {
      throw new Error(message);
    },
  };
}

function docPath(key: string) {
  const match = /^tf:doc:(pdf|cover):([a-f0-9]{16})$/.exec(key);
  if (!match) throw new Error('That file could not be saved.');
  return join(docDir, match[1], `${match[2]}.json`);
}

function dirStore(): KeyValue {
  return {
    async get(key) {
      try {
        return await readFile(docPath(key), 'utf8');
      } catch {
        return null;
      }
    },
    async set(key, value) {
      const path = docPath(key);
      await mkdir(dirname(path), { recursive: true });
      const tmp = `${path}.${process.pid}.tmp`;
      await writeFile(tmp, value);
      await rename(tmp, path);
    },
  };
}

export function docStore(): KeyValue {
  return remoteKv() ?? (process.env.VERCEL ? unavailable('Set DATABASE_URL to save data on Vercel.') : dirStore());
}

function docKey(kind: 'pdf' | 'cover', id: string) {
  return `tf:doc:${kind}:${id}`;
}

export async function saveDocFile(kind: 'pdf' | 'cover', bytes: Uint8Array, store: KeyValue = docStore()) {
  const type = kind === 'pdf' ? checkPdf(bytes) : checkCover(bytes);
  const id = randomBytes(8).toString('hex');
  await store.set(docKey(kind, id), JSON.stringify({ type, data: Buffer.from(bytes).toString('base64') }));
  return kind === 'pdf' ? `/doc-pdfs/${id}` : `/doc-covers/${id}`;
}

function checkPdf(bytes: Uint8Array) {
  if (bytes.byteLength > PDF_LIMIT) throw new Error(PDF_SIZE_ERROR);
  if (!isPdf(bytes)) throw new Error(PDF_TYPE_ERROR);
  return 'application/pdf' as const;
}

function checkCover(bytes: Uint8Array) {
  if (bytes.byteLength > COVER_LIMIT) throw new Error(COVER_SIZE_ERROR);
  const type = imageType(bytes);
  if (!type) throw new Error(COVER_TYPE_ERROR);
  return type;
}

export async function openDocFile(kind: 'pdf' | 'cover', id: string, store: KeyValue = docStore()) {
  if (!/^[a-f0-9]{16}$/.test(id)) return null;
  let raw: string | null;
  try {
    raw = await store.get(docKey(kind, id));
  } catch {
    return null;
  }
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { type?: unknown; data?: unknown };
    if (typeof parsed.data !== 'string' || typeof parsed.type !== 'string') return null;
    const bytes = new Uint8Array(Buffer.from(parsed.data, 'base64'));
    if (kind === 'pdf') {
      if (parsed.type !== 'application/pdf' || !isPdf(bytes)) return null;
      return { type: 'application/pdf' as const, bytes };
    }
    const type = imageType(bytes);
    if (!type || type !== parsed.type) return null;
    return { type, bytes };
  } catch {
    return null;
  }
}
