import type { KeyValue } from './kv.ts';
import { parseEnquiry, type Enquiry } from './enquiry.ts';

export const ENQUIRY_KEY = 'tf:enquiries';

export type DeliveryDeps = {
  kv: KeyValue;
  email: (item: Enquiry) => Promise<void>;
};

export async function acceptEnquiry(
  input: unknown,
  deps: DeliveryDeps,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const parsed = parseEnquiry(input);
  if (typeof parsed === 'string') return { ok: false, error: parsed };

  const item: Enquiry = {
    ...parsed,
    id: crypto.randomUUID(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  let saved = false;
  try {
    const raw = await deps.kv.get(ENQUIRY_KEY);
    const current = raw ? (JSON.parse(raw) as Enquiry[]) : [];
    const items = Array.isArray(current) ? current : [];
    items.unshift(item);
    await deps.kv.set(ENQUIRY_KEY, JSON.stringify(items.slice(0, 500)));
    saved = true;
  } catch {
    saved = false;
  }

  let mailed = false;
  try {
    await deps.email(item);
    mailed = true;
  } catch {
    mailed = false;
  }

  if (saved || mailed) return { ok: true };
  return { ok: false, error: 'The enquiry could not be saved. Call the office instead.' };
}
