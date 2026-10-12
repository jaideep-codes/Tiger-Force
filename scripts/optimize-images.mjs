import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import sharp from 'sharp';

const root = new URL('../public/media/', import.meta.url);

async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const found = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await files(path)));
    else if (/\.jpe?g$/i.test(entry.name)) found.push(path);
  }
  return found;
}

let saved = 0;
for (const path of await files(root.pathname)) {
  const before = await stat(path);
  if (before.size < 250_000) continue;
  const ext = extname(path).toLowerCase();
  const image = sharp(await readFile(path), { failOn: 'none' }).rotate();
  const meta = await image.metadata();
  const resized = image.resize({ width: 1800, height: 1800, fit: 'inside', withoutEnlargement: true });
  const output = ext === '.png' ? await resized.png({ compressionLevel: 9, palette: true }).toBuffer() : await resized.jpeg({ quality: 72, mozjpeg: true }).toBuffer();
  if (output.length >= before.size) continue;
  await writeFile(path, output);
  saved += before.size - output.length;
  console.log(`${path} ${before.size} -> ${output.length} (${meta.width}x${meta.height})`);
}
console.log(`saved ${saved} bytes`);
