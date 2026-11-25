import { randomBytes } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { remoteKv, type KeyValue } from './kv.ts';

export const LOGO_LIMIT = 800 * 1024;
export const LOGO_SIZE_ERROR = 'Use an image under 800 KB.';
export const LOGO_TYPE_ERROR = 'Use a JPEG, PNG or WebP image.';

const logoDir = join(process.cwd(), 'data/logos');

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

function logoPath(key: string) {
  const id = key.startsWith('tf:logo:') ? key.slice('tf:logo:'.length) : '';
  if (!/^[a-f0-9]{16}$/.test(id)) throw new Error('That image could not be saved.');
  return join(logoDir, `${id}.json`);
}

function dirStore(): KeyValue {
  return {
    async get(key) {
      try {
        return await readFile(logoPath(key), 'utf8');
      } catch {
        return null;
      }
    },
    async set(key, value) {
      const path = logoPath(key);
      await mkdir(dirname(path), { recursive: true });
      const tmp = `${path}.${process.pid}.tmp`;
      await writeFile(tmp, value);
      await rename(tmp, path);
    },
  };
}

export function logoStore(): KeyValue {
  return remoteKv() ?? (process.env.VERCEL ? unavailable('Set DATABASE_URL to save data on Vercel.') : dirStore());
}

export function imageType(bytes: Uint8Array): 'image/jpeg' | 'image/png' | 'image/webp' | null {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  if (
    bytes.length >= 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return 'image/png';
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }
  return null;
}

export async function saveLogo(bytes: Uint8Array, store: KeyValue = logoStore()) {
  if (bytes.byteLength > LOGO_LIMIT) throw new Error(LOGO_SIZE_ERROR);
  const type = imageType(bytes);
  if (!type) throw new Error(LOGO_TYPE_ERROR);
  const id = randomBytes(8).toString('hex');
  await store.set(`tf:logo:${id}`, JSON.stringify({ type, data: Buffer.from(bytes).toString('base64') }));
  return `/client-logos/${id}`;
}

export async function openLogo(id: string, store: KeyValue = logoStore()) {
  if (!/^[a-f0-9]{16}$/.test(id)) return null;
  let raw: string | null;
  try {
    raw = await store.get(`tf:logo:${id}`);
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
