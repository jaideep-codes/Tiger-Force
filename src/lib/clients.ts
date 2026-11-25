import { clientLetters, clientLogos, surveyAssignments } from '../data/site.ts';

export const CLIENT_LIMITS = {
  title: 80,
  lede: 400,
  count: 100000,
  logos: 80,
  logoName: 120,
  letters: 60,
  client: 160,
  quote: 800,
  surveys: 60,
  survey: 200,
} as const;

export type ClientLogo = { name: string; src: string };
export type ClientLetter = { client: string; quote: string };
export type ClientsContent = {
  title: string;
  lede: string;
  count: number;
  logos: ClientLogo[];
  letters: ClientLetter[];
  surveys: string[];
};

function text(value: unknown) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim();
}

function countOf(value: unknown) {
  if (typeof value === 'number' && Number.isInteger(value)) return value;
  if (typeof value === 'string' && /^\d+$/.test(value.trim())) return Number(value.trim());
  return null;
}

function logoSrcOk(src: string) {
  return /^\/media\/clients\/client-\d{2}\.jpg$/.test(src) || /^\/client-logos\/[a-f0-9]{16}$/.test(src);
}

export function defaultClients(): ClientsContent {
  return {
    title: 'Our clients',
    lede: 'Government organisations, universities, hospitals, hotels, manufacturers and logistics companies.',
    count: 102,
    logos: clientLogos.map(({ name, src }) => ({ name, src })),
    letters: clientLetters.map(({ client, quote }) => ({ client, quote })),
    surveys: [...surveyAssignments],
  };
}

export function parseClients(input: unknown): ClientsContent | string {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return 'Clients page details are missing.';
  const body = input as Record<string, unknown>;
  const title = text(body.title);
  const lede = text(body.lede);
  const count = countOf(body.count);
  if (!title || title.length > CLIENT_LIMITS.title) {
    return `Add a page title, up to ${CLIENT_LIMITS.title} characters.`;
  }
  if (!lede || lede.length > CLIENT_LIMITS.lede) {
    return `Add an introduction, up to ${CLIENT_LIMITS.lede} characters.`;
  }
  if (count === null || count < 0 || count > CLIENT_LIMITS.count) {
    return 'Organisations served needs a whole number.';
  }

  if (!Array.isArray(body.logos)) return 'Logos are missing.';
  if (body.logos.length < 1 || body.logos.length > CLIENT_LIMITS.logos) {
    return `Keep between 1 and ${CLIENT_LIMITS.logos} logos.`;
  }
  const logos: ClientLogo[] = [];
  for (const item of body.logos) {
    const row = item as Record<string, unknown>;
    const name = text(row?.name);
    const src = typeof row?.src === 'string' ? row.src.trim() : '';
    if (!name || name.length > CLIENT_LIMITS.logoName) {
      return `Each logo needs a name, up to ${CLIENT_LIMITS.logoName} characters.`;
    }
    if (!logoSrcOk(src)) return 'Each logo needs an image from this site.';
    logos.push({ name, src });
  }

  if (!Array.isArray(body.letters)) return 'Letters are missing.';
  if (body.letters.length > CLIENT_LIMITS.letters) return `Keep the letters to ${CLIENT_LIMITS.letters}.`;
  const letters: ClientLetter[] = [];
  for (const item of body.letters) {
    const row = item as Record<string, unknown>;
    const client = text(row?.client);
    const quote = text(row?.quote);
    if (!client || client.length > CLIENT_LIMITS.client) {
      return `Each letter needs a client name, up to ${CLIENT_LIMITS.client} characters.`;
    }
    if (!quote || quote.length > CLIENT_LIMITS.quote) {
      return `Each letter needs a quote, up to ${CLIENT_LIMITS.quote} characters.`;
    }
    letters.push({ client, quote });
  }

  if (!Array.isArray(body.surveys)) return 'Survey assignments are missing.';
  if (body.surveys.length > CLIENT_LIMITS.surveys) {
    return `Keep the survey list to ${CLIENT_LIMITS.surveys}.`;
  }
  const surveys: string[] = [];
  for (const item of body.surveys) {
    const name = text(item);
    if (!name || name.length > CLIENT_LIMITS.survey) {
      return `Each survey assignment needs a name, up to ${CLIENT_LIMITS.survey} characters.`;
    }
    surveys.push(name);
  }

  return { title, lede, count, logos, letters, surveys };
}
