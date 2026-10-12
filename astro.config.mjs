import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

export default defineConfig({
  site: 'https://www.tigerforcegroup.com',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  vite: {
    server: { watch: { ignored: ['**/src/data/cms.json'] } },
  },
});
