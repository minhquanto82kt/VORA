import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TOUR_GALLERIES } from '../data/tourGalleries';

interface TourImageSliderProps {
  images: string[];
  alt: string;
  caption?: string;
  captionSub?: string;
  autoPlayMs?: number;
}

export const TourImageSlider: React.FC<TourImageSliderProps> = ({
  images,
  alt,
  caption,
  captionSub,
  autoPlayMs = 4500,
}) => {
  const slides = images.length > 0 ? images : [];
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (dir: -1 | 1) => {
      if (slides.length <= 1) return;
      setIndex((i) => (i + dir + slides.length) % slides.length);
    },
    [slides.length]
  );

  useEffect(() => {
    setIndex(0);
  }, [slides.join('|')]);

  useEffect(() => {
    if (slides.length <= 1 || !autoPlayMs) return;
    const t = window.setInterval(() => go(1), autoPlayMs);
    return () => window.clearInterval(t);
  }, [slides.length, autoPlayMs, go]);

  if (slides.length === 0) {
    return (
      <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-200 flex items-center justify-center text-sm text-slate-500">
        Chưa có ảnh
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-100 group">
      {slides.map((src, i) => (
        <img
          key={`${src}-${i}`}
          src={src}
          alt={`${alt} — ảnh ${i + 1}`}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            i === index ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
          }`}
        />
      ))}

      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-slate-900/75 via-transparent to-transparent pointer-events-none" />

      {(caption || captionSub) && (
        <div className="absolute bottom-4 left-4 right-4 z-[3] text-white pointer-events-none">
          {caption && <p className="text-xs font-semibold text-sky-300">{caption}</p>}
          {captionSub && <p className="text-sm font-medium text-slate-100 mt-0.5">{captionSub}</p>}
        </div>
      )}

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Ảnh trước"
            className="absolute left-2 top-1/2 z-[4] -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 hover:bg-black/60 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Ảnh sau"
            className="absolute right-2 top-1/2 z-[4] -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 hover:bg-black/60 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-3 left-1/2 z-[4] flex -translate-x-1/2 gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Chuyển đến ảnh ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>

          <span className="absolute top-3 right-3 z-[4] rounded-md bg-black/45 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm tabular-nums">
            {index + 1} / {slides.length}
          </span>
        </>
      )}
    </div>
  );
};

/** Resolve gallery: tour.gallery → TOUR_GALLERIES[id] → cover image */
export function tourGallery(tour: { id?: string; image: string; gallery?: string[] }): string[] {
  if (tour.gallery && tour.gallery.length > 0) return tour.gallery;
  if (tour.id && TOUR_GALLERIES[tour.id]?.length) return TOUR_GALLERIES[tour.id];
  return tour.image ? [tour.image] : [];
}
