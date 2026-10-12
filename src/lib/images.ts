import manifest from '../data/image-sizes.json';

type Entry = { width: number; height: number; widths: number[] };

const entries: Record<string, Entry> = manifest;

const variant = (src: string, width: number) =>
  src.replace(/^\/media\//, '/media/_opt/').replace(/\.\w+$/, `-${width}.webp`);

export function responsive(src: string, sizes: string) {
  const entry = entries[src];
  if (!entry) return { src, decoding: 'async' as const };
  return {
    src: variant(src, entry.widths.at(-1)!),
    srcset: entry.widths.map((w) => `${variant(src, w)} ${w}w`).join(', '),
    sizes,
    width: entry.width,
    height: entry.height,
    decoding: 'async' as const,
  };
}

export function fullSize(src: string) {
  const entry = entries[src];
  return entry ? variant(src, entry.widths.at(-1)!) : src;
}
