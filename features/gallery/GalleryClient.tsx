'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, Images } from 'lucide-react';
import { getGalleryImages } from '@/services/propertyService';
import { cn, PLACEHOLDER_IMAGE } from '@/lib/utils';

interface GalleryImage {
  id: string;
  url: string;
  caption?: string;
  category?: string;
  createdAt: string;
}

export default function GalleryClient() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  useEffect(() => {
    getGalleryImages().then((imgs) => {
      setImages(imgs as GalleryImage[]);
    }).finally(() => setLoading(false));
  }, []);

  const categories = ['all', ...Array.from(new Set(images.map((i) => i.category || 'general')))];
  const filtered = activeCategory === 'all' ? images : images.filter((i) => (i.category || 'general') === activeCategory);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prevImage = () => setLightboxIdx((i) => (i !== null ? (i === 0 ? filtered.length - 1 : i - 1) : null));
  const nextImage = () => setLightboxIdx((i) => (i !== null ? (i === filtered.length - 1 ? 0 : i + 1) : null));

  if (loading) {
    return (
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
        {[...Array(12)].map((_, i) => (
          <div key={i} className={cn('shimmer rounded-xl break-inside-avoid', i % 3 === 0 ? 'h-64' : i % 3 === 1 ? 'h-48' : 'h-56')} />
        ))}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-neutral-400">
        <Images size={56} className="mb-4 opacity-30" />
        <p className="font-heading font-semibold text-xl text-neutral-600">No gallery images yet</p>
        <p className="text-sm mt-2">Check back soon for new photos</p>
      </div>
    );
  }

  return (
    <>
      {/* Category Filter */}
      {categories.length > 2 && (
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium capitalize transition-all border',
                activeCategory === cat
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'border-neutral-200 text-neutral-600 hover:border-brand-300 bg-white'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* Masonry Grid */}
      <div className="columns-2 sm:columns-3 lg:columns-4 gap-4">
        {filtered.map((image, idx) => (
          <div
            key={image.id}
            className="break-inside-avoid mb-4 group cursor-pointer overflow-hidden rounded-xl"
            onClick={() => openLightbox(idx)}
          >
            <div className="relative overflow-hidden rounded-xl">
              <Image
                src={image.url}
                alt={image.caption || 'Gallery image'}
                width={400}
                height={300}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
                }}
              />
              <div className="absolute inset-0 bg-brand-900/0 group-hover:bg-brand-900/30 transition-all duration-300 flex items-end">
                {image.caption && (
                  <p className="text-white text-xs font-medium p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    {image.caption}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white z-10"
          >
            <X size={20} />
          </button>
          <div className="relative w-full max-w-4xl mx-4" onClick={(e) => e.stopPropagation()}>
            <Image
              src={filtered[lightboxIdx].url}
              alt={filtered[lightboxIdx].caption || 'Gallery image'}
              width={1200}
              height={800}
              className="object-contain w-full max-h-[80vh] rounded-xl"
              onError={(e) => {
                (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
              }}
            />
            {filtered[lightboxIdx].caption && (
              <p className="text-white/70 text-sm text-center mt-3">{filtered[lightboxIdx].caption}</p>
            )}
          </div>
          {filtered.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white">←</button>
              <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center text-white">→</button>
            </>
          )}
        </div>
      )}
    </>
  );
}
