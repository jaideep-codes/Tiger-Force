import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.tigerforcegroup.com',
  output: 'server',
  adapter: vercel(),
  redirects: {
    '/MDs-Profile': '/mds-profile',
    '/MDs-Message': '/mds-message',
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
