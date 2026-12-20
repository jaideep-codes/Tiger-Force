export const GALLERY_LIMITS = {
  title: 80,
  lede: 400,
  photos: 48,
  label: 80,
  alt: 200,
} as const;

export type GalleryPhoto = { src: string; alt: string; label: string };

export type GalleryContent = {
  title: string;
  lede: string;
  photos: GalleryPhoto[];
};

const DEFAULT_PHOTOS: GalleryPhoto[] = [
  { src: '/media/gallery/housekeeping-lobby-team.jpg', alt: 'Tiger Force housekeeping staff posed in a hotel lobby, with colleagues mopping and wiping a wall behind them.', label: 'Housekeeping team' },
  { src: '/media/gallery/housekeeping-pressure-wash.jpg', alt: 'A Tiger Force worker pressure-washing a factory floor beside a yellow industrial cleaner.', label: 'Floor cleaning' },
  { src: '/media/gallery/housekeeping-industrial-work.jpg', alt: 'Tiger Force staff pressure-washing, scrubbing floors, wiping equipment and cleaning overhead beams in a factory.', label: 'Industrial cleaning' },
  { src: '/media/gallery/housekeeping-industrial-services.jpg', alt: 'A Tiger Force industrial cleaning poster showing floor, structure, plant and warehouse cleaning.', label: 'Industrial services' },
  { src: '/media/gallery/lobby-formation.jpg', alt: 'Tiger Force guards formed up in a glass lobby.', label: 'On post' },
  { src: '/media/gallery/team-outdoor.jpg', alt: 'Tiger Force guards lined up outside a site.', label: 'The team' },
  { src: '/media/gallery/picture-12.jpg', alt: 'A fire-extinguisher drill in an open yard.', label: 'Fire drill' },
  { src: '/media/gallery/picture-1.jpg', alt: 'A large Tiger Force parade on an open ground.', label: 'Parade' },
  { src: '/media/gallery/picture-19.jpg', alt: 'Tiger Force guards at an exhibition stand.', label: 'Event duty' },
  { src: '/media/gallery/lobby-inspection.jpg', alt: 'A supervisor briefing a line of Tiger Force guards.', label: 'Briefing' },
  { src: '/media/gallery/training-parade.jpg', alt: 'Guards drilling outdoors under instruction.', label: 'Drill' },
  { src: '/media/gallery/training-session.jpg', alt: 'Guards taking notes in a classroom session.', label: 'Classroom' },
  { src: '/media/gallery/manpower-team.jpg', alt: 'Tiger Force manpower staff in reception, food and beverage, accounts, back office, IT desk and call centre roles.', label: 'Manpower team' },
  { src: '/media/gallery/manpower-staff.jpg', alt: 'Four Tiger Force manpower staff in housekeeping, site, office and maintenance uniforms.', label: 'Manpower staff' },
  { src: '/media/manpower-patient-support.jpg', alt: 'A Tiger Force attendant pushing an elderly patient in a wheelchair through a hospital corridor, with the caption Compassionate Patient Support for Better Healthcare.', label: 'Patient support' },
  { src: '/media/gallery/manpower-stretcher.jpg', alt: 'Two Tiger Force attendants moving a patient on a hospital stretcher.', label: 'Stretcher transfer' },
  { src: '/media/gallery/manpower-wheelchair.jpg', alt: 'A Tiger Force attendant pushing a patient in a wheelchair past hospital department signs.', label: 'Wheelchair escort' },
  { src: '/media/gallery/team-salute.jpg', alt: 'A Tiger Force team saluting outdoors.', label: 'Team salute' },
];

const shippedSrcs = new Set([
  ...DEFAULT_PHOTOS.map((photo) => photo.src),
  '/media/manpower-front.jpg',
  '/media/manpower-front.webp',
  '/media/housekeeping-2.jpg',
  '/media/housekeeping-hospital.jpg',
  '/media/manpower-patient-support.jpg',
  '/media/hero.jpg',
  '/media/gallery/lobby-formation.jpg',
  '/media/gallery/training-parade.jpg',
  '/media/gallery/housekeeping-team.jpg',
  '/media/gallery/housekeeping-lobby-team.jpg',
  '/media/gallery/housekeeping-pressure-wash.jpg',
  '/media/gallery/housekeeping-industrial-work.jpg',
  '/media/gallery/housekeeping-industrial-services.jpg',
  '/media/gallery/picture-1.jpg',
  '/media/gallery/picture-20.jpg',
  '/media/gallery/material-salute.jpg',
  '/media/gallery/material-pair-salute.jpg',
  '/media/gallery/material-radio.jpg',
  '/media/gallery/material-detector.jpg',
  '/media/gallery/material-ceremonial.jpg',
  '/media/gallery/material-squad.jpg',
]);

function text(value: unknown) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim();
}

function photoSrcOk(src: string) {
  return shippedSrcs.has(src) || /^\/gallery-photos\/[a-f0-9]{16}$/.test(src);
}

export function defaultGallery(): GalleryContent {
  return {
    title: 'Gallery',
    lede: 'Guards in uniform, teams on post, and training in the field.',
    photos: DEFAULT_PHOTOS.map((photo) => ({ ...photo })),
  };
}

export function parseGallery(input: unknown): GalleryContent | string {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return 'Gallery page details are missing.';
  const body = input as Record<string, unknown>;
  const title = text(body.title);
  const lede = text(body.lede);
  if (!title || title.length > GALLERY_LIMITS.title) {
    return `Add a page title, up to ${GALLERY_LIMITS.title} characters.`;
  }
  if (!lede || lede.length > GALLERY_LIMITS.lede) {
    return `Add an introduction, up to ${GALLERY_LIMITS.lede} characters.`;
  }
  if (!Array.isArray(body.photos)) return 'Photographs are missing.';
  if (body.photos.length > GALLERY_LIMITS.photos) return `Keep the photographs to ${GALLERY_LIMITS.photos}.`;

  const photos: GalleryPhoto[] = [];
  for (const item of body.photos) {
    const row = item as Record<string, unknown>;
    const label = text(row?.label);
    const alt = text(row?.alt);
    const src = typeof row?.src === 'string' ? row.src.trim() : '';
    if (!label || label.length > GALLERY_LIMITS.label) {
      return `Each photograph needs a caption, up to ${GALLERY_LIMITS.label} characters.`;
    }
    if (!alt || alt.length > GALLERY_LIMITS.alt) {
      return `Each photograph needs a description, up to ${GALLERY_LIMITS.alt} characters.`;
    }
    if (!photoSrcOk(src)) return 'Each photograph needs an image from this site.';
    photos.push({ src, alt, label });
  }

  return { title, lede, photos };
}

export function applyGalleryShowcase<T extends { href: string; title: string; lede: string; image?: string }>(
  pages: readonly T[],
  gallery: GalleryContent,
): T[] {
  const image = gallery.photos[0]?.src;
  return pages.map((page) => {
    if (page.href !== '/gallery') return page;
    const next = { ...page, title: gallery.title, lede: gallery.lede };
    if (image) next.image = image;
    return next;
  });
}
