import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { videoPoster, videoUrl } from '../content/video';

// Shows only a cover picture and a play button. The video itself is downloaded when the visitor taps play,
// so pages with videos load as fast as pages without them.
export default function VideoPlayer({ src, poster, fallbackPoster, title }) {
  const [playing, setPlaying] = useState(false);
  // If the web-sized copy is not ready yet (Cloudinary is still preparing it), play the original file.
  const [useOriginal, setUseOriginal] = useState(false);
  const cover = poster || videoPoster(src) || fallbackPoster || '';
  const url = videoUrl(src);

  if (playing) {
    return (
      <video controls autoPlay playsInline className="w-full h-full object-contain"
        src={useOriginal ? src : url} poster={cover || undefined}
        onError={() => { if (!useOriginal && url !== src) setUseOriginal(true); }}>
        Your browser does not support the video tag.
      </video>
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={title ? `Play video: ${title}` : 'Play video'}
      className="group relative block w-full h-full cursor-pointer">
      {cover && <img src={cover} alt="" loading="lazy" className="w-full h-full object-cover" />}
      <span className="absolute inset-0 bg-navy-dark/30 group-hover:bg-navy-dark/20 transition-colors" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-gold text-navy-dark shadow-xl transition-transform group-hover:scale-110">
          <Play className="h-7 w-7 md:h-9 md:w-9 translate-x-0.5" fill="currentColor" />
        </span>
      </span>
    </button>
  );
}
