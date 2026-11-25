import type { APIRoute } from 'astro';
import { openDocFile } from '../../lib/doc-files';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
  const file = await openDocFile('cover', params.id ?? '');
  if (!file) return new Response(null, { status: 404 });
  return new Response(new Blob([file.bytes]), {
    headers: {
      'content-type': file.type,
      'x-content-type-options': 'nosniff',
      'cache-control': 'public, max-age=31536000, immutable',
    },
  });
};
