import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.tigerforcegroup.com',
  output: 'server',
  adapter: vercel(),
  vite: {
    server: { watch: { ignored: ['**/src/data/cms.json'] } },
  },
});
