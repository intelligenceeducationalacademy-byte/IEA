import React from 'react';

// Shows the WHOLE picture inside a frame of any shape: nothing is cut off. The space the picture
// doesn't cover is filled with a soft, blurred copy of the same picture instead of plain bars.
// Fills its parent (give the parent a size). Both <img> tags use the same address, so it downloads once.
export default function FitImage({ src, alt = '', title, loading = 'lazy', fetchPriority, className = '' }) {
  if (!src) return null;
  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <img src={src} alt="" aria-hidden="true" loading={loading} decoding="async"
        className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-60 pointer-events-none select-none" />
      <img src={src} alt={alt} title={title} loading={loading} fetchPriority={fetchPriority} decoding="async"
        className="relative w-full h-full object-contain" />
    </div>
  );
}
