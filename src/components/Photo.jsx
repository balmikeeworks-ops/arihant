import { useEffect, useRef, useState } from 'react';
import { PHOTOS } from '../config';

// Responsive, self-hosted WebP. Width/height prevent layout shift; lazy unless `priority`.
// If the file is missing, renders `fallback` instead of a broken image.
export default function Photo({ id, alt, className = '', sizes = '(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw', priority = false, fallback = null }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const img = ref.current; // error may have fired before hydration
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) return fallback;

  const p = PHOTOS[id] || { widths: [800, 480], ratio: [3, 2] };
  const [big, small] = p.widths;
  const [rw, rh] = p.ratio;
  return (
    <img
      ref={ref}
      onError={() => setFailed(true)}
      src={`/images/${id}-${big}.webp`}
      srcSet={`/images/${id}-${small}.webp ${small}w, /images/${id}-${big}.webp ${big}w`}
      sizes={sizes}
      width={big}
      height={Math.round((big * rh) / rw)}
      alt={alt ?? p.alt ?? ''}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
    />
  );
}
