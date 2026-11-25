import assert from 'node:assert/strict';
import test from 'node:test';
import {
  COVER_LIMIT,
  COVER_SIZE_ERROR,
  COVER_TYPE_ERROR,
  PDF_LIMIT,
  PDF_SIZE_ERROR,
  PDF_TYPE_ERROR,
  isPdf,
  openDocFile,
  saveDocFile,
} from './doc-files.ts';
import { memoryKv } from './kv.ts';

const pdf = Uint8Array.from([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34]);
const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);

test('detects a PDF header', () => {
  assert.equal(isPdf(pdf), true);
  assert.equal(isPdf(png), false);
  assert.equal(isPdf(Uint8Array.from([0x25, 0x50, 0x44, 0x46])), false);
});

test('stores a PDF and a cover and reads the same bytes back', async () => {
  const kv = memoryKv();
  const href = await saveDocFile('pdf', pdf, kv);
  const cover = await saveDocFile('cover', png, kv);
  assert.match(href, /^\/doc-pdfs\/[a-f0-9]{16}$/);
  assert.match(cover, /^\/doc-covers\/[a-f0-9]{16}$/);
  const openedPdf = await openDocFile('pdf', href.slice('/doc-pdfs/'.length), kv);
  const openedCover = await openDocFile('cover', cover.slice('/doc-covers/'.length), kv);
  assert.equal(openedPdf?.type, 'application/pdf');
  assert.deepEqual(openedPdf?.bytes, pdf);
  assert.equal(openedCover?.type, 'image/png');
  assert.deepEqual(openedCover?.bytes, png);
  assert.equal(await openDocFile('cover', href.slice('/doc-pdfs/'.length), kv), null);
});

test('rejects the wrong type and oversized files', async () => {
  const kv = memoryKv();
  await assert.rejects(() => saveDocFile('pdf', png, kv), new Error(PDF_TYPE_ERROR));
  await assert.rejects(() => saveDocFile('cover', pdf, kv), new Error(COVER_TYPE_ERROR));
  const bigPdf = new Uint8Array(PDF_LIMIT + 1);
  bigPdf.set(pdf);
  await assert.rejects(() => saveDocFile('pdf', bigPdf, kv), new Error(PDF_SIZE_ERROR));
  const bigCover = new Uint8Array(COVER_LIMIT + 1);
  bigCover.set(png);
  await assert.rejects(() => saveDocFile('cover', bigCover, kv), new Error(COVER_SIZE_ERROR));
});

test('refuses a stored file whose bytes do not match its type', async () => {
  const kv = memoryKv();
  await kv.set('tf:doc:pdf:0123456789abcdef', JSON.stringify({ type: 'application/pdf', data: Buffer.from(png).toString('base64') }));
  await kv.set('tf:doc:cover:fedcba9876543210', JSON.stringify({ type: 'image/png', data: Buffer.from(pdf).toString('base64') }));
  assert.equal(await openDocFile('pdf', '0123456789abcdef', kv), null);
  assert.equal(await openDocFile('cover', 'fedcba9876543210', kv), null);
  assert.equal(await openDocFile('pdf', '../etc/passwd', kv), null);
});
