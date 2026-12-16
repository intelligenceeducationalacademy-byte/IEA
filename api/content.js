// GET  /api/content -> { files, versions, store }      (admin only)
// POST /api/content { files: {name: data}, versions, uploads? } -> saves after validation (admin only)
import { CONTENT_FILES, validate } from '../src/content/schema.js';
import { allowMethods, fail, jsonBody, rateLimit, requireAdmin, sameOrigin, send } from './_lib/http.js';
import { ConflictError, StoreError, getStore } from './_lib/store.js';

const LABELS = { site: 'site info', about: 'about', notices: 'notice board', events: 'events', results: 'results', courses: 'courses' };

export default async function handler(req, res) {
  if (!allowMethods(req, res, ['GET', 'POST']) || !rateLimit(req, res, 'content', 60) || !sameOrigin(req, res)) return;
  if (!requireAdmin(req, res)) return;

  let store;
  try { store = getStore(); } catch (e) { return fail(res, 503, e.message); }

  try {
    if (req.method === 'GET') {
      const { files, versions } = await store.readAll();
      return send(res, 200, { ok: true, files, versions, store: store.kind });
    }

    const body = jsonBody(req);
    if (!body || typeof body.files !== 'object' || !body.files) return fail(res, 400, 'Nothing to save');
    const names = Object.keys(body.files);
    if (!names.length || names.some((n) => !CONTENT_FILES.includes(n))) return fail(res, 400, 'Unknown content file');

    const clean = {};
    const errors = [];
    for (const name of names) {
      const { value, errors: e } = validate(name, body.files[name]);
      clean[name] = value;
      errors.push(...e.map((x) => ({ file: name, ...x })));
    }
    if (errors.length) return fail(res, 422, 'Some fields need fixing', { errors: errors.slice(0, 50) });

    const uploads = Array.isArray(body.uploads) ? body.uploads.slice(0, 50).filter((u) => u && typeof u.path === 'string' && typeof u.ref === 'string') : [];
    // Only commit uploaded images that the saved content actually uses.
    const used = JSON.stringify(clean);
    const keep = uploads.filter((u) => used.includes(`"${u.path}"`));

    const result = await store.save({
      files: clean,
      versions: body.versions || {},
      uploads: keep,
      message: `content: update ${names.map((n) => LABELS[n]).join(', ')} (admin panel)`,
    });
    return send(res, 200, { ok: true, ...result, store: store.kind });
  } catch (e) {
    if (e instanceof ConflictError) return fail(res, 409, 'Someone else saved changes first. Reload to get the latest content, then make your change again.');
    if (e instanceof StoreError) return fail(res, 502, e.message);
    console.error('content error', e);
    return fail(res, 500, 'Something went wrong while saving');
  }
}
