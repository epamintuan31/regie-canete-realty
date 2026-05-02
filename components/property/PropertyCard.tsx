'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, MapPin, Maximize2, BedDouble, Bath, Ruler } from 'lucide-react';
import { cn, formatPrice, getPropertyTypeLabel, getStatusColor, PLACEHOLDER_IMAGE } from '@/lib/utils';
import { useFavorites } from '@/hooks/useFavorites';
import type { Property } from '@/types';

interface PropertyCardProps {
  property: Property;
  className?: string;
  priority?: boolean;
}

export default function PropertyCard({ property, className, priority = false }: PropertyCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(property.id);
  const primaryImage = property.images?.find((i) => i.isPrimary) || property.images?.[0];
  const imgSrc = primaryImage?.url || PLACEHOLDER_IMAGE;

  return (
    <article
      className={cn(
        'card group cursor-pointer animate-fade-up opacity-0',
        'hover:-translate-y-1 transition-all duration-300',
        className
      )}
      style={{ animationFillMode: 'forwards' }}
    >
      {/* Image */}
      <Link href={`/property/${property.slug}`} className="block relative overflow-hidden aspect-[4/3]">
        <Image
          src={imgSrc}
          alt={property.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          priority={priority}
          onError={(e) => {
            (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE;
          }}
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="badge bg-brand-600 text-white text-[11px]">
            {getPropertyTypeLabel(property.type)}
          </span>
          {property.isFeatured && (
            <span className="badge bg-gold-500 text-white text-[11px]">
              ★ Featured
            </span>
          )}
        </div>

        {/* Status */}
        <div className="absolute top-3 right-12">
          <span className={cn('badge text-[11px]', getStatusColor(property.status))}>
            {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
          </span>
        </div>

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(property.id);
          }}
          className={cn(
            'absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-md',
            fav
              ? 'bg-rose-500 text-white'
              : 'bg-white/90 text-neutral-500 hover:text-rose-500 hover:bg-white'
          )}
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={14} fill={fav ? 'currentColor' : 'none'} />
        </button>

        {/* Image count */}
        {property.images?.length > 1 && (
          <div className="absolute bottom-3 right-3 glass text-xs font-medium px-2 py-1 rounded-lg text-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
            {property.images.length} photos
          </div>
        )}
      </Link>

      {/* Content */}
      <Link href={`/property/${property.slug}`} className="block p-4">
        {/* Price */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <div className="font-heading font-bold text-2xl text-brand-700 leading-none">
              {formatPrice(property.price)}
            </div>
            {property.priceLabel && (
              <div className="text-xs text-neutral-500 mt-0.5">{property.priceLabel}</div>
            )}
          </div>
          <span className="text-xs font-medium bg-brand-50 text-brand-600 px-2 py-1 rounded-lg shrink-0">
            {property.listingType === 'for_sale' ? 'For Sale' : 'For Rent'}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading font-semibold text-base text-neutral-900 line-clamp-2 leading-snug mb-2 group-hover:text-brand-700 transition-colors">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-neutral-500 text-sm mb-3">
          <MapPin size={13} className="shrink-0" />
          <span className="truncate">{property.location.city}, {property.location.province}</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 pt-3 border-t border-neutral-100 text-sm text-neutral-600">
          {property.lotSize && (
            <div className="flex items-center gap-1">
              <Ruler size={13} className="text-neutral-400" />
              <span>{property.lotSize.toLocaleString()} sqm</span>
            </div>
          )}
          {property.floorArea && (
            <div className="flex items-center gap-1">
              <Maximize2 size={13} className="text-neutral-400" />
              <span>{property.floorArea} sqm</span>
            </div>
          )}
          {property.features?.bedrooms && (
            <div className="flex items-center gap-1">
              <BedDouble size={13} className="text-neutral-400" />
              <span>{property.features.bedrooms}</span>
            </div>
          )}
          {property.features?.bathrooms && (
            <div className="flex items-center gap-1">
              <Bath size={13} className="text-neutral-400" />
              <span>{property.features.bathrooms}</span>
            </div>
          )}
          {!property.lotSize && !property.floorArea && !property.features?.bedrooms && (
            <span className="text-neutral-400 text-xs">Details available on request</span>
          )}
        </div>
      </Link>
    </article>
  );
}
