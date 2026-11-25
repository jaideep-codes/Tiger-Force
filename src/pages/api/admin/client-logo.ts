import type { APIRoute } from 'astro';
import { deny } from '../../../lib/auth';
import { LOGO_LIMIT, LOGO_SIZE_ERROR, LOGO_TYPE_ERROR, saveLogo } from '../../../lib/logos';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const blocked = deny(request);
  if (blocked) return blocked;
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: 'That image could not be read.' }, { status: 400 });
  }
  const file = form.get('file');
  if (!(file instanceof Blob) || file.size < 1) {
    return Response.json({ error: 'Choose an image.' }, { status: 400 });
  }
  if (file.size > LOGO_LIMIT) return Response.json({ error: LOGO_SIZE_ERROR }, { status: 400 });
  try {
    const src = await saveLogo(new Uint8Array(await file.arrayBuffer()));
    return Response.json({ src });
  } catch (reason) {
    const message = reason instanceof Error ? reason.message : 'That image could not be saved.';
    const rejected = message === LOGO_SIZE_ERROR || message === LOGO_TYPE_ERROR;
    const safe = rejected || message === 'Set DATABASE_URL to save data on Vercel.' || message === 'That image could not be saved.';
    return Response.json(
      { error: safe ? message : 'That image could not be saved.' },
      { status: rejected ? 400 : 500 },
    );
  }
};
