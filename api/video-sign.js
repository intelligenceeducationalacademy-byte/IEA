// POST /api/video-sign -> a short-lived signature that lets the admin panel upload one video
// straight to Cloudinary (videos are too large to pass through this server). Admin only.
// The Cloudinary API secret stays on the server; the signature only allows uploads into the
// iea-videos folder, in mp4/mov/webm format, and expires after one hour.
import crypto from 'node:crypto';
import { allowMethods, fail, rateLimit, requireAdmin, sameOrigin, send } from './_lib/http.js';
import { VIDEO_POSTER, VIDEO_WEB } from '../src/content/video.js';

const EAGER = `${VIDEO_WEB}/mp4|${VIDEO_POSTER}/jpg`;

export function signParams(params, secret) {
  const toSign = Object.keys(params).sort().map((k) => `${k}=${params[k]}`).join('&');
  return crypto.createHash('sha1').update(toSign + secret).digest('hex');
}

export default function handler(req, res) {
  if (!allowMethods(req, res, ['POST']) || !rateLimit(req, res, 'video-sign', 20) || !sameOrigin(req, res)) return;
  if (!requireAdmin(req, res)) return;

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !secret || !/^[a-z0-9_-]+$/i.test(cloudName)) {
    return fail(res, 503, 'Video uploads are not set up yet (add the Cloudinary settings in Vercel).');
  }

  // eager: Cloudinary builds the web version and the cover picture once, right after upload.
  // (On the free plan, videos over 40 MB cannot be resized on the fly when someone presses play.)
  const params = {
    allowed_formats: 'mp4,mov,webm',
    eager: EAGER,
    eager_async: 'true',
    folder: 'iea-videos',
    timestamp: Math.floor(Date.now() / 1000),
  };
  send(res, 200, { ok: true, cloudName, apiKey, signature: signParams(params, secret), ...params });
}
