// Where content is read from and saved to.
//  - github: on Vercel. Saves become one commit on the repo; Vercel rebuilds the site from it.
//  - local:  only inside this project's own dev/preview server (vite.config.js sets IEA_CONTENT_STORE=local).
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { CONTENT_FILES } from '../../src/content/schema.js';

const CONTENT_DIR = 'src/content';
const UPLOAD_DIR = 'public/uploads';
const UPLOAD_PATH = /^public\/uploads\/[a-z0-9][a-z0-9-]{0,60}\.(webp|jpg|png)$/;

export class ConflictError extends Error {}
export class StoreError extends Error {}

const sha1 = (s) => crypto.createHash('sha1').update(s).digest('hex');
const pretty = (data) => JSON.stringify(data, null, 2) + '\n';

export function newUploadName(base, ext) {
  const clean = String(base || 'image').toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'image';
  return `${clean}-${crypto.randomBytes(5).toString('hex')}.${ext}`;
}

// ---------------------------------------------------------------- local
function localStore() {
  const root = process.cwd();
  const file = (name) => path.join(root, CONTENT_DIR, `${name}.json`);
  const writeAtomic = (p, data) => { const tmp = `${p}.${process.pid}.tmp`; fs.writeFileSync(tmp, data); fs.renameSync(tmp, p); };
  return {
    kind: 'local',
    async readAll() {
      const files = {}; const versions = {};
      for (const name of CONTENT_FILES) {
        const raw = fs.readFileSync(file(name), 'utf8');
        files[name] = JSON.parse(raw);
        versions[name] = sha1(raw);
      }
      return { files, versions };
    },
    async uploadImage(buffer, name) {
      const rel = `${UPLOAD_DIR}/${name}`;
      fs.writeFileSync(path.join(root, rel), buffer);
      return { path: `/uploads/${name}`, ref: 'local' };
    },
    async save({ files, versions }) {
      for (const name of Object.keys(files)) {
        const current = sha1(fs.readFileSync(file(name), 'utf8'));
        if (versions?.[name] !== current) throw new ConflictError(name);
      }
      const out = {};
      for (const [name, data] of Object.entries(files)) {
        const raw = pretty(data);
        writeAtomic(file(name), raw);
        out[name] = sha1(raw);
      }
      return { versions: out, commit: null };
    },
  };
}

// ---------------------------------------------------------------- github
function githubStore() {
  const token = String(process.env.GITHUB_TOKEN || '').trim();
  // "owner/name"; a pasted link like https://github.com/owner/name(.git) is accepted too.
  const repo = String(process.env.GITHUB_REPO || '').trim()
    .replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/\.git$/i, '').replace(/\/+$/, '');
  const branch = String(process.env.GITHUB_BRANCH || '').trim() || 'main';
  if (!token) throw new StoreError('Saving is not set up: GITHUB_TOKEN is missing in the Vercel settings (add it, then Redeploy).');
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) {
    throw new StoreError(`Saving is not set up: GITHUB_REPO must look like owner/repo (e.g. intelligenceeducationalacademy-byte/IEA)${repo ? `, not "${repo.slice(0, 80)}"` : ' and is missing'}.`);
  }

  const api = async (method, url, body) => {
    const res = await fetch(`https://api.github.com/repos/${repo}${url}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'iea-admin',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 409 || res.status === 422) {
      const msg = await res.text();
      if (url.startsWith('/git/refs')) throw new ConflictError('branch moved');
      throw new StoreError(`GitHub refused the change (${res.status}): ${msg.slice(0, 200)}`);
    }
    if (res.status === 401) throw new StoreError('GitHub refused the token: GITHUB_TOKEN is wrong or expired. Make a new one and update it in Vercel.');
    if (res.status === 403 || res.status === 404) {
      throw new StoreError(`GitHub cannot reach ${repo} with this token (${res.status}). Check GITHUB_REPO, and that the token was made on the repo owner's account with access to this repo (Contents: read and write).`);
    }
    if (!res.ok) throw new StoreError(`GitHub request failed (${res.status})`);
    return res.json();
  };
  const head = async () => (await api('GET', `/git/ref/heads/${branch}`)).object.sha;
  const getFile = (name, ref) => api('GET', `/contents/${CONTENT_DIR}/${name}.json?ref=${ref}`);

  return {
    kind: 'github',
    async readAll() {
      const ref = await head();
      const files = {}; const versions = {};
      await Promise.all(CONTENT_FILES.map(async (name) => {
        const f = await getFile(name, ref);
        files[name] = JSON.parse(Buffer.from(f.content, 'base64').toString('utf8'));
        versions[name] = f.sha; // git blob sha of the file
      }));
      return { files, versions };
    },
    async uploadImage(buffer, name) {
      // A blob is stored in the repo but is not part of the site until a save commits it.
      const blob = await api('POST', '/git/blobs', { content: buffer.toString('base64'), encoding: 'base64' });
      return { path: `/uploads/${name}`, ref: blob.sha };
    },
    async save({ files, versions, uploads = [], message }) {
      const parent = await head();
      // Someone else changed one of these files since it was loaded? Stop instead of overwriting.
      await Promise.all(Object.keys(files).map(async (name) => {
        const f = await getFile(name, parent);
        if (versions?.[name] !== f.sha) throw new ConflictError(name);
      }));
      const tree = [];
      const out = {};
      for (const [name, data] of Object.entries(files)) {
        const blob = await api('POST', '/git/blobs', { content: pretty(data), encoding: 'utf-8' });
        tree.push({ path: `${CONTENT_DIR}/${name}.json`, mode: '100644', type: 'blob', sha: blob.sha });
        out[name] = blob.sha;
      }
      for (const u of uploads) {
        const rel = `public${u.path}`;
        if (!UPLOAD_PATH.test(rel) || !/^[0-9a-f]{40}$/.test(u.ref)) throw new StoreError('Invalid upload reference');
        tree.push({ path: rel, mode: '100644', type: 'blob', sha: u.ref });
      }
      const base = await api('GET', `/git/commits/${parent}`);
      const newTree = await api('POST', '/git/trees', { base_tree: base.tree.sha, tree });
      const commit = await api('POST', '/git/commits', { message, tree: newTree.sha, parents: [parent] });
      await api('PATCH', `/git/refs/heads/${branch}`, { sha: commit.sha, force: false });
      return { versions: out, commit: commit.sha };
    },
  };
}

export function getStore() {
  // "local" is only ever set by this project's Vite dev/preview server, never on Vercel.
  if (process.env.IEA_CONTENT_STORE === 'local' && !process.env.VERCEL) return localStore();
  return githubStore();
}
