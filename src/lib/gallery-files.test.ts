import assert from 'node:assert/strict';
import test from 'node:test';
import { PHOTO_LIMIT, PHOTO_SIZE_ERROR, PHOTO_TYPE_ERROR, openPhoto, savePhoto } from './gallery-files.ts';
import { memoryKv } from './kv.ts';

const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
const jpeg = Uint8Array.from([0xff, 0xd8, 0xff, 0xd9]);

test('stores a photograph and reads the same bytes back', async () => {
  const kv = memoryKv();
  const src = await savePhoto(png, kv);
  assert.match(src, /^\/gallery-photos\/[a-f0-9]{16}$/);
  const opened = await openPhoto(src.slice('/gallery-photos/'.length), kv);
  assert.equal(opened?.type, 'image/png');
  assert.deepEqual(opened?.bytes, png);
});

test('rejects other file types and oversized images', async () => {
  const kv = memoryKv();
  await assert.rejects(() => savePhoto(Uint8Array.from([0x47, 0x49, 0x46, 0x38]), kv), new Error(PHOTO_TYPE_ERROR));
  const big = new Uint8Array(PHOTO_LIMIT + 1);
  big.set(jpeg);
  await assert.rejects(() => savePhoto(big, kv), new Error(PHOTO_SIZE_ERROR));
});

test('refuses a stored file whose bytes do not match its type', async () => {
  const kv = memoryKv();
  await kv.set('tf:photo:0123456789abcdef', JSON.stringify({ type: 'image/jpeg', data: Buffer.from(png).toString('base64') }));
  assert.equal(await openPhoto('0123456789abcdef', kv), null);
  assert.equal(await openPhoto('../etc/passwd', kv), null);
});
