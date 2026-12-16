// POST /api/upload { name, data (base64) } -> { path, ref }   (admin only)
// Accepts only real JPEG / PNG / WebP images up to 3 MB. The server picks the file name.
import { allowMethods, fail, jsonBody, rateLimit, requireAdmin, sameOrigin, send } from './_lib/http.js';
import { StoreError, getStore, newUploadName } from './_lib/store.js';

const MAX_BYTES = 3 * 1024 * 1024;

function sniff(buf) {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.length > 12 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buf.length > 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}

export default async function handler(req, res) {
  if (!allowMethods(req, res, ['POST']) || !rateLimit(req, res, 'upload', 60) || !sameOrigin(req, res)) return;
  if (!requireAdmin(req, res)) return;

  const body = jsonBody(req);
  const data = typeof body?.data === 'string' ? body.data : '';
  if (!data || data.length > Math.ceil(MAX_BYTES / 3) * 4 + 8 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return fail(res, 400, 'Image is missing or larger than 3 MB');
  const buf = Buffer.from(data, 'base64');
  if (buf.length > MAX_BYTES) return fail(res, 413, 'Image is larger than 3 MB');
  const ext = sniff(buf);
  if (!ext) return fail(res, 415, 'Only JPEG, PNG or WebP images are allowed');

  try {
    const store = getStore();
    const result = await store.uploadImage(buf, newUploadName(body.name, ext));
    send(res, 200, { ok: true, ...result });
  } catch (e) {
    if (e instanceof StoreError) return fail(res, 503, e.message);
    console.error('upload error', e);
    fail(res, 500, 'Upload failed');
  }
}
