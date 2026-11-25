import { randomBytes } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { remoteKv, type KeyValue } from './kv.ts';
import { imageType } from './logos.ts';

// Stay under Vercel's 4.5 MB request limit, with room for the multipart wrapper.
export const PHOTO_LIMIT = 2 * 1024 * 1024;
export const PHOTO_SIZE_ERROR = 'Use an image under 2 MB.';
export const PHOTO_TYPE_ERROR = 'Use a JPEG, PNG or WebP image.';

const photoDir = join(process.cwd(), 'data/gallery');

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

function photoPath(key: string) {
  const id = key.startsWith('tf:photo:') ? key.slice('tf:photo:'.length) : '';
  if (!/^[a-f0-9]{16}$/.test(id)) throw new Error('That image could not be saved.');
  return join(photoDir, `${id}.json`);
}

function dirStore(): KeyValue {
  return {
    async get(key) {
      try {
        return await readFile(photoPath(key), 'utf8');
      } catch {
        return null;
      }
    },
    async set(key, value) {
      const path = photoPath(key);
      await mkdir(dirname(path), { recursive: true });
      const tmp = `${path}.${process.pid}.tmp`;
      await writeFile(tmp, value);
      await rename(tmp, path);
    },
  };
}

export function photoStore(): KeyValue {
  return remoteKv() ?? (process.env.VERCEL ? unavailable('Set DATABASE_URL to save data on Vercel.') : dirStore());
}

export async function savePhoto(bytes: Uint8Array, store: KeyValue = photoStore()) {
  if (bytes.byteLength > PHOTO_LIMIT) throw new Error(PHOTO_SIZE_ERROR);
  const type = imageType(bytes);
  if (!type) throw new Error(PHOTO_TYPE_ERROR);
  const id = randomBytes(8).toString('hex');
  await store.set(`tf:photo:${id}`, JSON.stringify({ type, data: Buffer.from(bytes).toString('base64') }));
  return `/gallery-photos/${id}`;
}

export async function openPhoto(id: string, store: KeyValue = photoStore()) {
  if (!/^[a-f0-9]{16}$/.test(id)) return null;
  let raw: string | null;
  try {
    raw = await store.get(`tf:photo:${id}`);
  } catch {
    return null;
  }
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { type?: unknown; data?: unknown };
    if (typeof parsed.data !== 'string') return null;
    const bytes = new Uint8Array(Buffer.from(parsed.data, 'base64'));
    const type = imageType(bytes);
    if (!type || type !== parsed.type) return null;
    return { type, bytes };
  } catch {
    return null;
  }
}
