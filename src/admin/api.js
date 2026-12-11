// Talks to the admin API. Every request carries the X-IEA-Admin header (cross-site pages cannot add it)
// and sends JSON; the session lives in an HttpOnly cookie that page scripts can never read.
export class ApiError extends Error {
  constructor(status, data) {
    super(data?.error || (status ? `Request failed (${status})` : 'No connection. Check your internet and try again.'));
    this.status = status;
    this.data = data;
  }
}

async function call(method, url, body) {
  let res;
  try {
    res = await fetch(url, {
      method,
      credentials: 'same-origin',
      cache: 'no-store',
      headers: body === undefined ? { 'X-IEA-Admin': '1' } : { 'X-IEA-Admin': '1', 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, null);
  }
  let data = null;
  try { data = await res.json(); } catch { /* not JSON */ }
  if (!res.ok) throw new ApiError(res.status, data);
  return data;
}

export const api = {
  session: () => call('GET', '/api/session'),
  login: (password) => call('POST', '/api/login', { password }),
  logout: () => call('POST', '/api/logout', {}),
  load: () => call('GET', '/api/content'),
  save: (files, versions, uploads) => call('POST', '/api/content', { files, versions, uploads }),
  upload: (name, data) => call('POST', '/api/upload', { name, data }),
  videoSign: () => call('POST', '/api/video-sign', {}),
};

// Sends a video straight from the browser to Cloudinary (too big to pass through our server).
// The server only hands out a short-lived signature. Resolves with the video's https link.
export const VIDEO_MAX_MB = 100;
export async function uploadVideo(file, onProgress) {
  if (!/^video\/(mp4|quicktime|webm)$/.test(file.type)) throw new Error('Please choose an MP4, MOV or WebM video.');
  if (file.size > VIDEO_MAX_MB * 1024 * 1024) throw new Error(`That video is over ${VIDEO_MAX_MB} MB. Shorten it or lower its quality first.`);
  const sign = await api.videoSign();
  const form = new FormData();
  form.append('file', file);
  for (const k of ['api_key', 'timestamp', 'signature', 'folder', 'allowed_formats', 'eager', 'eager_async']) {
    form.append(k, String(k === 'api_key' ? sign.apiKey : sign[k]));
  }
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${encodeURIComponent(sign.cloudName)}/video/upload`);
    xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress?.(Math.round((e.loaded / e.total) * 100)); };
    xhr.onerror = () => reject(new Error('Upload failed. Check your internet and try again.'));
    xhr.onload = () => {
      let data = null;
      try { data = JSON.parse(xhr.responseText); } catch { /* not JSON */ }
      if (xhr.status >= 200 && xhr.status < 300 && data?.secure_url) resolve(data.secure_url);
      else reject(new Error(data?.error?.message ? `Cloudinary: ${data.error.message}` : `Upload failed (${xhr.status})`));
    };
    xhr.send(form);
  });
}

// Shrinks a photo in the browser before upload: max 1600px wide, WebP, ~80% quality.
// Phone photos (5–10 MB) become ~150–400 KB, so pages stay fast.
export async function prepareImage(file, maxSide = 1600) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error('Please choose a JPG, PNG or WebP image.');
  if (file.size > 25 * 1024 * 1024) throw new Error('That image is too large (over 25 MB).');
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.getContext('2d').drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  let blob = null;
  for (const q of [0.82, 0.7, 0.55]) {
    blob = await new Promise((r) => canvas.toBlob(r, 'image/webp', q));
    if (blob && blob.size < 2.5 * 1024 * 1024) break;
  }
  if (!blob || blob.type !== 'image/webp') {
    // Very old browsers cannot make WebP: fall back to JPEG.
    blob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.8));
  }
  if (!blob || blob.size > 3 * 1024 * 1024) throw new Error('Could not make this image small enough. Try a smaller photo.');
  const buf = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return { base64: btoa(bin), blob, width: w, height: h };
}

export const slugify = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
export const uid = (prefix = 'item') => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export const todayISO = () => new Date().toISOString().slice(0, 10);
