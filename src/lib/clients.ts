export type Contract = { client: string; services: string; period: string; deployed: number; place: string };

const text = (value: unknown) => String(value ?? '').trim();

export function parseContracts(input: unknown): Contract[] | string {
  if (!Array.isArray(input)) return 'The client list is missing.';
  if (input.length > 200) return 'Keep the list to 200 clients.';
  const contracts: Contract[] = [];
  for (const item of input) {
    const row = (item ?? {}) as Record<string, unknown>;
    const client = text(row.client);
    const services = text(row.services);
    const period = text(row.period);
    const place = text(row.place);
    const deployed = Number(row.deployed);
    if (!client || client.length > 120) return 'Each client needs an organisation name.';
    if (!services || services.length > 120) return `Add the services for ${client}.`;
    if (!period || period.length > 40) return `Add the period for ${client}, for example “2021 to date”.`;
    if (!place || place.length > 80) return `Add the location for ${client}.`;
    if (!Number.isInteger(deployed) || deployed < 0 || deployed > 100000) {
      return `Enter a whole number of people deployed for ${client}.`;
    }
    contracts.push({ client, services, period, deployed, place });
  }
  return contracts;
}

export function parseClientNames(input: unknown): string[] | string {
  if (!Array.isArray(input)) return 'The partial client list is missing.';
  const seen = new Set<string>();
  const names: string[] = [];
  for (const item of input) {
    const name = text(item);
    if (!name) continue;
    if (name.length > 160) return `Shorten “${name.slice(0, 40)}…” to 160 characters.`;
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    names.push(name);
  }
  if (names.length > 400) return 'Keep the list to 400 names.';
  return names;
}
