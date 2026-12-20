import assert from 'node:assert/strict';
import test from 'node:test';
import { GALLERY_LIMITS, applyGalleryShowcase, defaultGallery, parseGallery } from './gallery.ts';

const sample = () => ({
  title: 'Gallery',
  lede: 'Teams on duty.',
  photos: [
    { src: '/media/gallery/picture-1.jpg', alt: 'Guards on parade.', label: 'Morning parade' },
  ],
});

test('defaults match the shipped gallery page and stay valid', () => {
  const gallery = defaultGallery();
  assert.equal(gallery.title, 'Gallery');
  assert.equal(gallery.lede, 'Guards in uniform, teams on post, and training in the field.');
  assert.equal(gallery.photos.length, 18);
  assert.deepEqual(gallery.photos[0], {
    src: '/media/gallery/housekeeping-lobby-team.jpg',
    alt: 'Tiger Force housekeeping staff posed in a hotel lobby, with colleagues mopping and wiping a wall behind them.',
    label: 'Housekeeping team',
  });
  assert.deepEqual(
    gallery.photos.slice(0, 4).map((photo) => photo.src),
    [
      '/media/gallery/housekeeping-lobby-team.jpg',
      '/media/gallery/housekeeping-pressure-wash.jpg',
      '/media/gallery/housekeeping-industrial-work.jpg',
      '/media/gallery/housekeeping-industrial-services.jpg',
    ],
  );
  assert.deepEqual(
    gallery.photos.slice(-6).map((photo) => photo.src),
    [
      '/media/gallery/manpower-team.jpg',
      '/media/gallery/manpower-staff.jpg',
      '/media/manpower-patient-support.jpg',
      '/media/gallery/manpower-stretcher.jpg',
      '/media/gallery/manpower-wheelchair.jpg',
      '/media/gallery/team-salute.jpg',
    ],
  );
  assert.equal(new Set(gallery.photos.map((photo) => photo.label)).size, gallery.photos.length);
  assert.equal(typeof parseGallery(gallery), 'object');
});

test('accepts an uploaded photograph and trims text', () => {
  const parsed = parseGallery({
    ...sample(),
    title: '  Photographs  ',
    lede: '  Teams at work.\nOn site.  ',
    photos: [
      {
        src: '/gallery-photos/0123456789abcdef',
        alt: '  A fire drill.  ',
        label: '  Fire drill  ',
        extra: true,
      },
    ],
  });
  assert.deepEqual(parsed, {
    title: 'Photographs',
    lede: 'Teams at work. On site.',
    photos: [{ src: '/gallery-photos/0123456789abcdef', alt: 'A fire drill.', label: 'Fire drill' }],
  });
});

test('accepts the shipped photographs that live outside the gallery folder', () => {
  for (const src of [
    '/media/hero.jpg',
    '/media/housekeeping-2.jpg',
    '/media/housekeeping-hospital.jpg',
    '/media/gallery/housekeeping-lobby-team.jpg',
    '/media/gallery/housekeeping-pressure-wash.jpg',
    '/media/gallery/housekeeping-industrial-work.jpg',
    '/media/gallery/housekeeping-industrial-services.jpg',
    '/media/gallery/manpower-team.jpg',
    '/media/gallery/manpower-staff.jpg',
    '/media/manpower-patient-support.jpg',
    '/media/gallery/manpower-stretcher.jpg',
    '/media/gallery/manpower-wheelchair.jpg',
    '/media/gallery/lobby-formation.jpg',
    '/media/gallery/training-parade.jpg',
    '/media/gallery/material-salute.jpg',
    '/media/gallery/material-squad.jpg',
  ]) {
    const parsed = parseGallery({ ...sample(), photos: [{ src, alt: 'A team at work.', label: 'On duty' }] });
    assert.equal(typeof parsed, 'object');
  }
});

test('rejects photographs that are not site images', () => {
  for (const src of [
    'https://example.com/photo.jpg',
    '/media/gallery/../secret.jpg',
    '/media/gallery/not-shipped.jpg',
    '/gallery-photos/ABCDEF0123456789',
    '/gallery-photos/0123456789abcde',
    '/gallery-photos/0123456789abcdef/extra',
    'javascript:alert(1)',
  ]) {
    const parsed = parseGallery({ ...sample(), photos: [{ src, alt: 'A team at work.', label: 'On duty' }] });
    assert.equal(parsed, 'Each photograph needs an image from this site.');
  }
});

test('rejects a missing page, an overlong caption, and too many photographs', () => {
  assert.equal(parseGallery(null), 'Gallery page details are missing.');
  assert.equal(parseGallery([]), 'Gallery page details are missing.');
  assert.equal(parseGallery({ ...sample(), photos: 'nope' }), 'Photographs are missing.');
  assert.equal(
    parseGallery({ ...sample(), title: 'a'.repeat(GALLERY_LIMITS.title + 1) }),
    `Add a page title, up to ${GALLERY_LIMITS.title} characters.`,
  );
  assert.equal(
    parseGallery({ ...sample(), photos: [{ ...sample().photos[0], label: '   ' }] }),
    `Each photograph needs a caption, up to ${GALLERY_LIMITS.label} characters.`,
  );
  assert.equal(
    parseGallery({ ...sample(), photos: [{ ...sample().photos[0], alt: 'a'.repeat(GALLERY_LIMITS.alt + 1) }] }),
    `Each photograph needs a description, up to ${GALLERY_LIMITS.alt} characters.`,
  );
  assert.equal(
    parseGallery({ ...sample(), photos: Array.from({ length: GALLERY_LIMITS.photos + 1 }, () => sample().photos[0]) }),
    `Keep the photographs to ${GALLERY_LIMITS.photos}.`,
  );
});

test('allows an empty list and duplicate captions', () => {
  const empty = parseGallery({ ...sample(), photos: [] });
  assert.deepEqual(empty, { title: 'Gallery', lede: 'Teams on duty.', photos: [] });
  const photo = sample().photos[0];
  const parsed = parseGallery({ ...sample(), photos: [photo, { ...photo }] });
  assert.equal(typeof parsed, 'object');
  if (typeof parsed === 'string') return;
  assert.equal(parsed.photos.length, 2);
});

test('showcase door uses the saved gallery page', () => {
  const pages = [
    { href: '/gallery', title: 'Gallery', lede: 'Old', image: '/media/gallery/training-parade.jpg' },
    { href: '/clients', title: 'Clients', lede: 'Clients', image: '/media/hero/salute.jpg' },
  ];
  const saved = applyGalleryShowcase(pages, {
    title: 'Photographs',
    lede: 'Teams at work.',
    photos: [{ src: '/gallery-photos/0123456789abcdef', alt: 'A drill.', label: 'Drill' }],
  });
  assert.equal(saved[0].title, 'Photographs');
  assert.equal(saved[0].lede, 'Teams at work.');
  assert.equal(saved[0].image, '/gallery-photos/0123456789abcdef');
  assert.equal(saved[1].title, 'Clients');
  assert.equal(saved[1].image, '/media/hero/salute.jpg');

  const empty = applyGalleryShowcase(pages, { title: 'Gallery', lede: 'Still here.', photos: [] });
  assert.equal(empty[0].title, 'Gallery');
  assert.equal(empty[0].lede, 'Still here.');
  assert.equal(empty[0].image, '/media/gallery/training-parade.jpg');
});
