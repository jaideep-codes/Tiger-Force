import { defineMiddleware } from 'astro:middleware';

const PRIVATE = /^\/(admin|api)(\/|$)/;

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const { pathname } = context.url;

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
