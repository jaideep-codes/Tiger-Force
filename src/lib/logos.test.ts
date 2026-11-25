import assert from 'node:assert/strict';
import test from 'node:test';
import { memoryKv } from './kv.ts';
import { LOGO_LIMIT, LOGO_SIZE_ERROR, LOGO_TYPE_ERROR, imageType, openLogo, saveLogo } from './logos.ts';

const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
const jpeg = Uint8Array.from([0xff, 0xd8, 0xff, 0xd9]);
const webp = Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]);

test('detects jpeg, png and webp headers', () => {
  assert.equal(imageType(jpeg), 'image/jpeg');
  assert.equal(imageType(png), 'image/png');
  assert.equal(imageType(webp), 'image/webp');
  assert.equal(imageType(Uint8Array.from([0x47, 0x49, 0x46, 0x38, 0x39, 0x61])), null);
});

test('stores a logo and reads the same bytes back', async () => {
  const kv = memoryKv();
  const src = await saveLogo(png, kv);
  assert.match(src, /^\/client-logos\/[a-f0-9]{16}$/);
  const opened = await openLogo(src.slice('/client-logos/'.length), kv);
  assert.equal(opened?.type, 'image/png');
  assert.deepEqual(opened?.bytes, png);
});

test('rejects other file types and oversized images', async () => {
  const kv = memoryKv();
  await assert.rejects(() => saveLogo(Uint8Array.from([0x47, 0x49, 0x46, 0x38]), kv), new Error(LOGO_TYPE_ERROR));
  const big = new Uint8Array(LOGO_LIMIT + 1);
  big.set(jpeg);
  await assert.rejects(() => saveLogo(big, kv), new Error(LOGO_SIZE_ERROR));
});

test('refuses a stored file whose bytes do not match its type', async () => {
  const kv = memoryKv();
  await kv.set('tf:logo:0123456789abcdef', JSON.stringify({ type: 'image/jpeg', data: Buffer.from(png).toString('base64') }));
  assert.equal(await openLogo('0123456789abcdef', kv), null);
  assert.equal(await openLogo('../etc/passwd', kv), null);
});
