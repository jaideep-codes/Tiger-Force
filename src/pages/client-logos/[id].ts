import type { APIRoute } from 'astro';
import { openLogo } from '../../lib/logos';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const logo = await openLogo(params.id ?? '');
  if (!logo) return new Response(null, { status: 404 });
  return new Response(new Blob([logo.bytes]), {
    headers: {
      'content-type': logo.type,
      'x-content-type-options': 'nosniff',
      'cache-control': 'public, max-age=31536000, immutable',
    },
  });
};
