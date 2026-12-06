export const DOCUMENT_LIMITS = {
  title: 80,
  lede: 400,
  items: 12,
  itemTitle: 120,
  text: 500,
  meta: 80,
  alt: 200,
} as const;

export const SHIPPED_PDF = '/media/docs/tiger-force-group-profile.pdf';
export const SHIPPED_COVER = '/media/docs/group-profile-cover.jpg';

export type DocumentItem = {
  title: string;
  text: string;
  meta: string;
  href: string;
  cover: string;
  alt: string;
};

export type DocumentsContent = {
  title: string;
  lede: string;
  items: DocumentItem[];
};

export type ShowcasePage = {
  href: string;
  title: string;
  lede: string;
  image?: string;
  portrait?: boolean;
};

function text(value: unknown) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim();
}

function pdfSrcOk(src: string) {
  return src === SHIPPED_PDF || /^\/media\/docs\/[a-z0-9-]+\.pdf$/.test(src) || /^\/doc-pdfs\/[a-f0-9]{16}$/.test(src);
}

function coverSrcOk(src: string) {
  return src === SHIPPED_COVER || /^\/media\/docs\/[a-z0-9-]+\.jpe?g$/.test(src) || /^\/doc-covers\/[a-f0-9]{16}$/.test(src);
}

export function defaultDocuments(): DocumentsContent {
  return {
    title: 'Documents',
    lede: 'The group profile, to read online or download.',
    items: [
      {
        title: 'Group profile',
        text: 'Company profile, clients served, deployment procedure, training and leadership.',
        meta: '18 pages · PDF · 360 KB',
        href: SHIPPED_PDF,
        cover: SHIPPED_COVER,
        alt: 'First page of the Tiger Force Security Services profile.',
      },
    ],
  };
}

export function pdfFilename(title: string) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${slug || 'document'}.pdf`;
}

export function parseDocuments(input: unknown): DocumentsContent | string {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return 'Documents page details are missing.';
  const body = input as Record<string, unknown>;
  const title = text(body.title);
  const lede = text(body.lede);
  if (!title || title.length > DOCUMENT_LIMITS.title) {
    return `Add a page title, up to ${DOCUMENT_LIMITS.title} characters.`;
  }
  if (!lede || lede.length > DOCUMENT_LIMITS.lede) {
    return `Add an introduction, up to ${DOCUMENT_LIMITS.lede} characters.`;
  }
  if (!Array.isArray(body.items)) return 'Documents are missing.';
  if (body.items.length > DOCUMENT_LIMITS.items) return `Keep the documents to ${DOCUMENT_LIMITS.items}.`;

  const items: DocumentItem[] = [];
  for (const item of body.items) {
    const row = item as Record<string, unknown>;
    const itemTitle = text(row?.title);
    const itemText = text(row?.text);
    const meta = text(row?.meta);
    const alt = text(row?.alt);
    const href = typeof row?.href === 'string' ? row.href.trim() : '';
    const cover = typeof row?.cover === 'string' ? row.cover.trim() : '';
    if (!itemTitle || itemTitle.length > DOCUMENT_LIMITS.itemTitle) {
      return `Each document needs a title, up to ${DOCUMENT_LIMITS.itemTitle} characters.`;
    }
    if (!itemText || itemText.length > DOCUMENT_LIMITS.text) {
      return `Each document needs a description, up to ${DOCUMENT_LIMITS.text} characters.`;
    }
    if (!meta || meta.length > DOCUMENT_LIMITS.meta) {
      return `Each document needs a short detail line, up to ${DOCUMENT_LIMITS.meta} characters.`;
    }
    if (!alt || alt.length > DOCUMENT_LIMITS.alt) {
      return `Each document needs a cover description, up to ${DOCUMENT_LIMITS.alt} characters.`;
    }
    if (!pdfSrcOk(href)) return 'Each document needs a PDF from this site.';
    if (!coverSrcOk(cover)) return 'Each document needs a cover image from this site.';
    items.push({ title: itemTitle, text: itemText, meta, href, cover, alt });
  }

  return { title, lede, items };
}

export function applyDocumentShowcase<T extends ShowcasePage>(pages: readonly T[], documents: DocumentsContent): ShowcasePage[] {
  const cover = documents.items[0]?.cover;
  return pages.map((page) => {
    if (page.href !== '/documents') return page;
    const next: ShowcasePage = { ...page, title: documents.title, lede: documents.lede };
    if (cover) {
      next.image = cover;
      next.portrait = cover === SHIPPED_COVER;
    }
    return next;
  });
}
