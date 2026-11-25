import { defineMiddleware } from 'astro:middleware';

const PRIVATE = /^\/(admin|api)(\/|$)/;

/** Exact-case legacy URLs from the old PHP site. Must stay case-sensitive. */
const LEGACY_CASE: Record<string, string> = {
  '/MDs-Profile': '/mds-profile',
  '/MDs-Message': '/mds-message',
};

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const legacy = LEGACY_CASE[pathname];
  if (legacy) return context.redirect(legacy, 301);

  const response = await next();

  if (
    context.request.method === 'GET' &&
    response.status === 200 &&
    !PRIVATE.test(pathname) &&
    !response.headers.has('cache-control')
  ) {
    response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
    response.headers.set('CDN-Cache-Control', 'public, s-maxage=60, stale-while-revalidate=604800');
  }

  return response;
});
