// Video links: files on this site (/uploads/videos/*.mp4) or videos uploaded to Cloudinary from the admin panel.
// Shared by the website (VideoPlayer) and the content rules (schema.js).
export const SITE_VIDEO = /^\/uploads\/videos\/[a-z0-9][a-z0-9._-]*\.mp4$/i;
const CLOUDINARY = /^(https:\/\/res\.cloudinary\.com\/[a-z0-9_-]+\/video\/upload\/)((?:v\d+\/)?[a-z0-9][a-z0-9_./-]*?)\.(mp4|mov|webm)$/i;

// The same settings are pre-built at upload time (api/video-sign.js), so keep them in one place.
export const VIDEO_WEB = 'q_auto,w_1280,c_limit';
export const VIDEO_POSTER = 'so_1,w_960,c_limit,q_auto';

export const isVideoLink = (src) => SITE_VIDEO.test(src || '') || CLOUDINARY.test(src || '');

// Cloudinary sends a version sized and compressed for the web (always .mp4, max 1280px wide).
export function videoUrl(src) {
  const m = CLOUDINARY.exec(src || '');
  return m ? `${m[1]}${VIDEO_WEB}/${m[2]}.mp4` : src;
}

// Cloudinary makes a cover picture from the first second of the video.
export function videoPoster(src) {
  const m = CLOUDINARY.exec(src || '');
  return m ? `${m[1]}${VIDEO_POSTER}/${m[2]}.jpg` : '';
}
