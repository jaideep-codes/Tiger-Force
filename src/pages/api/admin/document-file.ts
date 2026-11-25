import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import {
  COVER_LIMIT,
  COVER_SIZE_ERROR,
  COVER_TYPE_ERROR,
  PDF_LIMIT,
  PDF_SIZE_ERROR,
  PDF_TYPE_ERROR,
  saveDocFile,
} from '../../../lib/doc-files';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const blocked = deny(request);
  if (blocked) return blocked;
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: 'That file could not be read.' }, { status: 400 });
  }
  const kind = form.get('kind');
  if (kind !== 'pdf' && kind !== 'cover') {
    return Response.json({ error: 'Choose a PDF or a cover image.' }, { status: 400 });
  }
  const file = form.get('file');
  if (!(file instanceof Blob) || file.size < 1) {
    return Response.json({ error: 'Choose a file.' }, { status: 400 });
  }
  const limit = kind === 'pdf' ? PDF_LIMIT : COVER_LIMIT;
  const sizeError = kind === 'pdf' ? PDF_SIZE_ERROR : COVER_SIZE_ERROR;
  if (file.size > limit) return Response.json({ error: sizeError }, { status: 400 });
  try {
    const src = await saveDocFile(kind, new Uint8Array(await file.arrayBuffer()));
    return Response.json({ src });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : 'That file could not be saved.';
    const rejected =
      message === PDF_SIZE_ERROR || message === PDF_TYPE_ERROR || message === COVER_SIZE_ERROR || message === COVER_TYPE_ERROR;
    const safe = rejected || message === 'Set DATABASE_URL to save data on Vercel.' || message === 'That file could not be saved.';
    return Response.json({ error: safe ? message : 'That file could not be saved.' }, { status: rejected ? 400 : 500 });
  }
};
