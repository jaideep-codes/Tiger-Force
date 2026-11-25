import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.tigerforcegroup.com',
  output: 'server',
  adapter: vercel(),
  // Case-only legacy paths (/MDs-Profile → /mds-profile) live in middleware —
  // Astro/Vercel matching is case-insensitive, so those redirects would loop.
  redirects: {
    '/EDs-profile': '/aditya-nanda',
    '/security-services': '/security',
    '/housekeeping-services': '/housekeeping',
    '/manpower-solutions': '/manpower',
    '/client': '/clients',
    '/document': '/documents',
    '/contact-us': '/contact',
    '/govt-institutes.html': '/clients',
  },
  vite: {
    server: { watch: { ignored: ['**/src/data/cms.json'] } },
  },
});
