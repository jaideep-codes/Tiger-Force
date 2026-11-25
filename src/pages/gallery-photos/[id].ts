import type { APIRoute } from 'astro';
import { openPhoto } from '../../lib/gallery-files';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const photo = await openPhoto(params.id ?? '');
  if (!photo) return new Response(null, { status: 404 });
  return new Response(new Blob([photo.bytes]), {
    headers: {
      'content-type': photo.type,
      'x-content-type-options': 'nosniff',
      'cache-control': 'public, max-age=31536000, immutable',
    },
  });
};
