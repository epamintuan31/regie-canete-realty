'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { cn, PLACEHOLDER_IMAGE } from '@/lib/utils';
import type { PropertyImage } from '@/types';

interface CarouselProps {
  images: PropertyImage[];
  title: string;
}

export default function ImageCarousel({ images, title }: CarouselProps) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const imgs = images?.length > 0 ? images : [{ url: PLACEHOLDER_IMAGE, alt: title }];

  const prev = useCallback(() => {
    setCurrent((c) => (c === 0 ? imgs.length - 1 : c - 1));
  }, [imgs.length]);

  const next = useCallback(() => {
    setCurrent((c) => (c === imgs.length - 1 ? 0 : c + 1));
  }, [imgs.length]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'Escape') setLightbox(false);
    },
    [prev, next]
  );

  return (
    <>
      {/* Main Carousel */}
      <div className="relative rounded-2xl overflow-hidden bg-neutral-100 group">
        <div className="aspect-[16/10] relative">
          <Image
            src={imgs[current].url}
            alt={imgs[current].alt || title}
            fill
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover transition-opacity duration-300"
            priority
            onError={(e) => {
              (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
            }}
          />

          {/* Lightbox trigger */}
          <button
            onClick={() => setLightbox(true)}
            className="absolute top-4 right-4 w-9 h-9 glass rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            aria-label="Open fullscreen"
          >
            <ZoomIn size={16} />
          </button>

          {/* Counter */}
          {imgs.length > 1 && (
            <div className="absolute bottom-4 right-4 glass text-sm font-medium px-3 py-1.5 rounded-xl">
              {current + 1} / {imgs.length}
            </div>
          )}

          {/* Arrows */}
          {imgs.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-white shadow-md"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 glass rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-white shadow-md"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails */}
        {imgs.length > 1 && (
          <div className="flex gap-2 p-3 overflow-x-auto no-scrollbar">
            {imgs.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  'relative w-16 h-12 rounded-lg overflow-hidden shrink-0 transition-all duration-200',
                  i === current
                    ? 'ring-2 ring-brand-600 ring-offset-1'
                    : 'opacity-60 hover:opacity-100'
                )}
                aria-label={`View image ${i + 1}`}
              >
                <Image
                  src={img.url}
                  alt={img.alt || `Image ${i + 1}`}
                  fill
                  sizes="64px"
                  className="object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
                  }}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setLightbox(false)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-label="Image lightbox"
        >
          <button
            onClick={() => setLightbox(false)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors z-10"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div
            className="relative w-full max-w-5xl max-h-[90vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={imgs[current].url}
              alt={imgs[current].alt || title}
              width={1200}
              height={800}
              className="object-contain w-full max-h-[80vh] rounded-xl"
              onError={(e) => {
                (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
              }}
            />
          </div>

          {imgs.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={24} />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {imgs.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
                    className={cn(
                      'rounded-full transition-all duration-200',
                      i === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                    )}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
