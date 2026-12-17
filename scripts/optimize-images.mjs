import { mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import sharp from 'sharp';

const root = 'public/media';
const out = 'public/media/_opt';
const manifestPath = 'src/data/image-sizes.json';
const widths = [480, 800, 1200, 1600];
const skip = new Set(['_opt', 'clients', 'crest']);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) yield path;
  }
}

const mtime = (path) => stat(path).then((s) => s.mtimeMs, () => 0);

const manifest = {};
let written = 0;

for await (const file of walk(root)) {
  const rel = relative(root, file).split(sep).join('/');
  const { width, height } = await sharp(file).metadata();
  const sizes = [...new Set(widths.map((w) => Math.min(w, width)))];
  const source = await mtime(file);

  const stem = rel.replace(/\.\w+$/, '');
  const keep = new Set(sizes.map((w) => join(out, `${stem}-${w}.webp`)));
  const dir = join(out, dirname(stem));
  for (const entry of await readdir(dir).catch(() => [])) {
    const target = join(dir, entry);
    if (!entry.startsWith(`${stem.split('/').at(-1)}-`) || !entry.endsWith('.webp') || keep.has(target)) continue;
    await rm(target);
    written += 1;
  }

  for (const w of sizes) {
    const target = join(out, `${stem}-${w}.webp`);
    if ((await mtime(target)) > source) continue;
    await mkdir(dirname(target), { recursive: true });
    await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 72, effort: 5 }).toFile(target);
    written += 1;
  }

  manifest[`/media/${rel}`] = { width, height, widths: sizes };
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`images: ${Object.keys(manifest).length} sources, ${written} variants written`);
