import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DOCUMENT_LIMITS,
  SHIPPED_COVER,
  SHIPPED_PDF,
  applyDocumentShowcase,
  defaultDocuments,
  parseDocuments,
  pdfFilename,
} from './documents.ts';

const sample = () => ({
  title: 'Documents',
  lede: 'Download the group profile.',
  items: [
    {
      title: 'Group profile',
      text: 'Company profile and training.',
      meta: '18 pages · PDF · 360 KB',
      href: SHIPPED_PDF,
      cover: SHIPPED_COVER,
      alt: 'First page of the profile.',
    },
  ],
});

test('defaults match the shipped documents page and stay valid', () => {
  const documents = defaultDocuments();
  assert.equal(documents.title, 'Documents');
  assert.equal(documents.lede, 'The group profile, to read online or download.');
  assert.deepEqual(documents.items, [
    {
      title: 'Group profile',
      text: 'Company profile, clients served, deployment procedure, training and leadership.',
      meta: '18 pages · PDF · 360 KB',
      href: SHIPPED_PDF,
      cover: SHIPPED_COVER,
      alt: 'First page of the Tiger Force Security Services profile.',
    },
  ]);
  assert.equal(typeof parseDocuments(documents), 'object');
});

test('accepts uploaded files and trims text', () => {
  const parsed = parseDocuments({
    ...sample(),
    title: '  Licences  ',
    lede: '  Read online.\nOr download.  ',
    items: [
      {
        title: '  PSARA  ',
        text: '  State licences.  ',
        meta: '  PDF  ',
        href: '/doc-pdfs/0123456789abcdef',
        cover: '/doc-covers/fedcba9876543210',
        alt: '  Cover  ',
        extra: true,
      },
    ],
  });
  assert.deepEqual(parsed, {
    title: 'Licences',
    lede: 'Read online. Or download.',
    items: [
      {
        title: 'PSARA',
        text: 'State licences.',
        meta: 'PDF',
        href: '/doc-pdfs/0123456789abcdef',
        cover: '/doc-covers/fedcba9876543210',
        alt: 'Cover',
      },
    ],
  });
});

test('accepts certificates stored with the site files', () => {
  const parsed = parseDocuments({
    ...sample(),
    items: [
      {
        ...sample().items[0],
        href: '/media/docs/iso-9001-2015.pdf',
        cover: '/media/docs/iso-9001-2015-cover.jpg',
      },
    ],
  });
  assert.equal(typeof parsed, 'object');
});

test('rejects files that are not site PDFs or covers', () => {
  const item = sample().items[0];
  for (const href of [
    'https://example.com/file.pdf',
    '/media/docs/../secret.pdf',
    '/doc-pdfs/ABCDEF0123456789',
    '/doc-covers/0123456789abcdef',
    SHIPPED_COVER,
    'javascript:alert(1)',
  ]) {
    assert.equal(parseDocuments({ ...sample(), items: [{ ...item, href }] }), 'Each document needs a PDF from this site.');
  }
  for (const cover of [
    'https://example.com/cover.jpg',
    '/media/docs/../secret.jpg',
    '/doc-covers/ABCDEF0123456789',
    '/doc-pdfs/0123456789abcdef',
    SHIPPED_PDF,
    'javascript:alert(1)',
  ]) {
    assert.equal(parseDocuments({ ...sample(), items: [{ ...item, cover }] }), 'Each document needs a cover image from this site.');
  }
});

test('rejects a missing page, an overlong field, and too many documents', () => {
  assert.equal(parseDocuments(null), 'Documents page details are missing.');
  assert.equal(parseDocuments([]), 'Documents page details are missing.');
  assert.equal(
    parseDocuments({ ...sample(), title: 'a'.repeat(DOCUMENT_LIMITS.title + 1) }),
    `Add a page title, up to ${DOCUMENT_LIMITS.title} characters.`,
  );
  assert.equal(
    parseDocuments({ ...sample(), items: [{ ...sample().items[0], text: '   ' }] }),
    `Each document needs a description, up to ${DOCUMENT_LIMITS.text} characters.`,
  );
  assert.equal(
    parseDocuments({ ...sample(), items: Array.from({ length: DOCUMENT_LIMITS.items + 1 }, () => sample().items[0]) }),
    `Keep the documents to ${DOCUMENT_LIMITS.items}.`,
  );
});

test('allows an empty list and duplicate titles', () => {
  const empty = parseDocuments({ ...sample(), items: [] });
  assert.deepEqual(empty, { title: 'Documents', lede: 'Download the group profile.', items: [] });
  const item = sample().items[0];
  const parsed = parseDocuments({ ...sample(), items: [item, { ...item }] });
  assert.equal(typeof parsed, 'object');
  if (typeof parsed === 'string') return;
  assert.equal(parsed.items.length, 2);
});

test('names downloads from the title', () => {
  assert.equal(pdfFilename('Group profile'), 'group-profile.pdf');
  assert.equal(pdfFilename('---'), 'document.pdf');
  assert.equal(pdfFilename('a'.repeat(80)), `${'a'.repeat(60)}.pdf`);
});

test('showcase door uses the saved documents page', () => {
  const pages = applyDocumentShowcase(
    [
      { href: '/gallery', title: 'Gallery', lede: 'Teams', image: '/media/gallery/training-parade.jpg' },
      { href: '/documents', title: 'Documents', lede: 'Old', image: '/old.jpg', portrait: true },
    ],
    defaultDocuments(),
  );
  assert.equal(pages[0].title, 'Gallery');
  assert.equal(pages[0].lede, 'Teams');
  assert.equal(pages[1].title, 'Documents');
  assert.equal(pages[1].lede, 'The group profile, to read online or download.');
  assert.equal(pages[1].image, SHIPPED_COVER);
  assert.equal(pages[1].portrait, true);

  const uploaded = applyDocumentShowcase(pages, {
    ...defaultDocuments(),
    title: 'Licences',
    lede: 'Download the licences.',
    items: [{ ...defaultDocuments().items[0], cover: '/doc-covers/0123456789abcdef' }],
  });
  assert.equal(uploaded[1].title, 'Licences');
  assert.equal(uploaded[1].lede, 'Download the licences.');
  assert.equal(uploaded[1].image, '/doc-covers/0123456789abcdef');
  assert.equal(uploaded[1].portrait, false);
});
