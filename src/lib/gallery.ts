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
  { src: '/media/gallery/lobby-formation.jpg', alt: 'Tiger Force guards standing at attention in a corporate lobby.', label: 'Lobby formation' },
  { src: '/media/gallery/lobby-inspection.jpg', alt: 'Tiger Force guards on inspection in a glass-walled corridor.', label: 'Site inspection' },
  { src: '/media/gallery/team-outdoor.jpg', alt: 'Tiger Force security team lined up outdoors in black uniform.', label: 'Security team' },
  { src: '/media/gallery/team-salute.jpg', alt: 'Tiger Force guards saluting during an outdoor parade.', label: 'Parade salute' },
  { src: '/media/gallery/training-fire-briefing.jpg', alt: 'Fire-safety briefing around a conference table with an extinguisher.', label: 'Fire-safety briefing' },
  { src: '/media/gallery/picture-1.jpg', alt: 'Tiger Force guards assembled for parade.', label: 'Morning parade' },
  { src: '/media/gallery/wa.jpg', alt: 'A briefing at a logistics yard.', label: 'Warehouse briefing' },
  { src: '/media/gallery/picture-12.jpg', alt: 'A firefighting drill during training.', label: 'Fire drill' },
  { src: '/media/gallery/picture-19.jpg', alt: 'Guards posted at an exhibition stand.', label: 'Exhibition duty' },
  { src: '/media/gallery/picture-212.jpg', alt: 'Event security escorting guests.', label: 'Event security' },
  { src: '/media/gallery/picture-20.jpg', alt: 'Tiger Force staff at a reception desk.', label: 'Control desk' },
  { src: '/media/hero.jpg', alt: 'Tiger Force guards in uniform.', label: 'Uniformed guards' },
  { src: '/media/housekeeping-hospital.jpg', alt: 'Housekeeping staff mopping a hospital corridor.', label: 'Hospital housekeeping' },
  { src: '/media/manpower-patient-support.jpg', alt: 'Staff assisting a patient in a wheelchair.', label: 'Patient support' },
  { src: '/media/gallery/training-parade.jpg', alt: 'Security personnel drilling outdoors under an instructor.', label: 'Training of security personnel' },
  { src: '/media/gallery/training-fire-class.jpg', alt: 'A firefighting class with an extinguisher demonstration.', label: 'Firefighting class' },
  { src: '/media/gallery/training-fire-drill-1.jpg', alt: 'A guard putting out a fire with an extinguisher during a drill.', label: 'Fire drill' },
  { src: '/media/gallery/training-fire-drill-2.jpg', alt: 'An extinguisher drill watched by trainees.', label: 'Extinguisher drill' },
  { src: '/media/gallery/training-casualty-carry.jpg', alt: 'Tiger Force guards practising a casualty carry.', label: 'First aid drill' },
  { src: '/media/gallery/training-session.jpg', alt: 'Guards writing a test in a training session.', label: 'Training session' },
  { src: '/media/gallery/housekeeping-team.jpg', alt: 'The Tiger Force housekeeping team in uniform at a hospital.', label: 'Housekeeping team' },
];

const shippedSrcs = new Set([
  ...DEFAULT_PHOTOS.map((photo) => photo.src),
  '/media/housekeeping-2.jpg',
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
    lede: 'Tiger Force teams on duty: training, events, warehouses and front desks.',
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
