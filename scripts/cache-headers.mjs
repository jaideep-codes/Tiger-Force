import { readFile, writeFile } from 'node:fs/promises';

const path = '.vercel/output/config.json';
const config = JSON.parse(await readFile(path, 'utf8'));

const rule = {
  src: '^/media/(.*)$',
  headers: { 'Cache-Control': 'public, max-age=604800, stale-while-revalidate=2592000' },
  continue: true,
};

config.routes = [rule, ...(config.routes ?? []).filter((route) => route.src !== rule.src)];
await writeFile(path, `${JSON.stringify(config, null, 2)}\n`);
