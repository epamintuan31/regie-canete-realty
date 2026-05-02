'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  MapPin, Ruler, Maximize2, BedDouble, Bath, Car, Building2,
  Calendar, Eye, Heart, Share2, ChevronRight, CheckCircle,
  Home
} from 'lucide-react';
import { getPropertyBySlug } from '@/services/propertyService';
import type { Property } from '@/types';
import { formatFullPrice, getPropertyTypeLabel, getStatusColor, cn } from '@/lib/utils';
import ImageCarousel from '@/components/property/ImageCarousel';
import dynamic from 'next/dynamic';
import ContactButtons from '@/components/property/ContactButtons';
import PropertyCardSkeleton from '@/components/property/PropertyCardSkeleton';
import { useFavorites } from '@/hooks/useFavorites';
import toast from 'react-hot-toast';

const PropertyMap = dynamic(() => import('@/components/property/PropertyMap'), {
  ssr: false,
  loading: () => <div className="h-64 rounded-2xl shimmer" />,
});

export default function PropertyDetailClient({ slug }: { slug: string }) {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundState, setNotFoundState] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    getPropertyBySlug(slug).then((p) => {
      if (!p) setNotFoundState(true);
      else setProperty(p);
    }).finally(() => setLoading(false));
  }, [slug]);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: property?.title, url }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(url);
      toast.success('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 animate-pulse">
        <div className="h-4 w-64 bg-neutral-200 rounded mb-6" />
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="aspect-[16/10] bg-neutral-200 rounded-2xl" />
            <div className="space-y-3">
              <div className="h-8 w-3/4 bg-neutral-200 rounded" />
              <div className="h-4 w-1/2 bg-neutral-200 rounded" />
            </div>
          </div>
          <div className="space-y-4">
            <div className="h-48 bg-neutral-200 rounded-2xl" />
            <div className="h-32 bg-neutral-200 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (notFoundState || !property) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
        <Home size={56} className="mx-auto text-neutral-300 mb-4" />
        <h1 className="font-heading text-3xl font-bold mb-4">Property Not Found</h1>
        <p className="text-neutral-500 mb-8">This property may have been sold or removed.</p>
        <Link href="/properties" className="btn-primary">
          Browse All Properties
        </Link>
      </div>
    );
  }

  const fav = isFavorite(property.id);
  const propertyUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-6 flex-wrap">
        <Link href="/" className="hover:text-brand-600 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link href="/properties" className="hover:text-brand-600 transition-colors">Properties</Link>
        <ChevronRight size={14} />
        <span className="text-neutral-800 font-medium truncate max-w-[200px]">{property.title}</span>
      </nav>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Carousel */}
          <ImageCarousel images={property.images} title={property.title} />

          {/* Title & Quick Info */}
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={cn('badge text-xs', getStatusColor(property.status))}>
                {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
              </span>
              <span className="badge bg-brand-100 text-brand-700 text-xs">
                {getPropertyTypeLabel(property.type)}
              </span>
              <span className="badge bg-neutral-100 text-neutral-600 text-xs">
                {property.listingType === 'for_sale' ? 'For Sale' : 'For Rent'}
              </span>
            </div>
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-heading text-3xl font-bold text-neutral-900 leading-tight">
                {property.title}
              </h1>
              <div className="flex items-center gap-2 shrink-0 mt-1">
                <button
                  onClick={() => { toggleFavorite(property.id); toast.success(fav ? 'Removed from favorites' : 'Added to favorites!'); }}
                  className={cn(
                    'w-10 h-10 rounded-xl border flex items-center justify-center transition-all',
                    fav
                      ? 'bg-rose-50 border-rose-200 text-rose-500'
                      : 'border-neutral-200 text-neutral-500 hover:border-rose-200 hover:text-rose-500'
                  )}
                  aria-label="Toggle favorite"
                >
                  <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
                </button>
                <button
                  onClick={handleShare}
                  className="w-10 h-10 rounded-xl border border-neutral-200 text-neutral-500 hover:border-brand-200 hover:text-brand-600 flex items-center justify-center transition-all"
                  aria-label="Share"
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-neutral-500 mt-3 text-sm">
              <MapPin size={14} />
              <span>{property.location.address}, {property.location.city}, {property.location.province}</span>
            </div>

            <div className="flex items-center gap-4 mt-3 text-xs text-neutral-400">
              {property.viewCount && (
                <span className="flex items-center gap-1.5">
                  <Eye size={13} /> {property.viewCount} views
                </span>
              )}
              {property.createdAt && (
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} /> Listed {new Date(property.createdAt).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })}
                </span>
              )}
            </div>
          </div>

          {/* Property Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Ruler, label: 'Lot Size', value: property.lotSize ? `${property.lotSize.toLocaleString()} sqm` : null },
              { icon: Maximize2, label: 'Floor Area', value: property.floorArea ? `${property.floorArea} sqm` : null },
              { icon: BedDouble, label: 'Bedrooms', value: property.features?.bedrooms?.toString() },
              { icon: Bath, label: 'Bathrooms', value: property.features?.bathrooms?.toString() },
              { icon: Car, label: 'Garage', value: property.features?.garage?.toString() },
              { icon: Building2, label: 'Floors', value: property.features?.floors?.toString() },
              { icon: Calendar, label: 'Year Built', value: property.features?.yearBuilt?.toString() },
            ]
              .filter((s) => s.value)
              .slice(0, 4)
              .map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-white rounded-xl p-4 border border-neutral-100 shadow-sm text-center">
                  <Icon size={20} className="text-brand-600 mx-auto mb-2" />
                  <div className="font-semibold text-neutral-900 text-lg">{value}</div>
                  <div className="text-xs text-neutral-500 mt-0.5">{label}</div>
                </div>
              ))}
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-sm">
            <h2 className="font-heading font-bold text-xl mb-4">About This Property</h2>
            <p className="text-neutral-600 leading-relaxed whitespace-pre-line">{property.description}</p>
          </div>

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-sm">
              <h2 className="font-heading font-bold text-xl mb-4">Amenities & Features</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 text-sm text-neutral-700">
                    <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                    {amenity}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Map */}
          {property.location.lat && property.location.lng && (
            <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-sm">
              <h2 className="font-heading font-bold text-xl mb-4">Location</h2>
              <PropertyMap
                lat={property.location.lat}
                lng={property.location.lng}
                title={property.title}
                address={property.location.address}
              />
              <p className="text-sm text-neutral-500 mt-3 flex items-center gap-1.5">
                <MapPin size={13} />
                {property.location.address}, {property.location.city}, {property.location.province}
              </p>
            </div>
          )}
        </div>

        {/* Sticky Sidebar */}
        <div className="space-y-4 lg:sticky lg:top-[calc(var(--nav-height)+1rem)]">
          {/* Price Card */}
          <div className="bg-white rounded-2xl p-6 border border-neutral-100 shadow-card">
            <div className="text-3xl font-heading font-bold text-brand-700 mb-1">
              {formatFullPrice(property.price)}
            </div>
            {property.priceLabel && (
              <div className="text-sm text-neutral-500 mb-4">{property.priceLabel}</div>
            )}
            <div className="text-sm text-neutral-500 mb-6">
              {property.listingType === 'for_sale' ? 'For Sale' : 'For Rent'} •{' '}
              <span className={cn('font-semibold', property.isAvailable ? 'text-emerald-600' : 'text-red-500')}>
                {property.isAvailable ? 'Available' : 'Not Available'}
              </span>
            </div>
            <ContactButtons propertyTitle={property.title} propertyUrl={propertyUrl} variant="sticky" />
          </div>

          {/* All features */}
          <div className="bg-white rounded-2xl p-5 border border-neutral-100 shadow-card">
            <h3 className="font-heading font-semibold text-base mb-4">Property Details</h3>
            <dl className="space-y-3">
              {[
                { label: 'Type', value: getPropertyTypeLabel(property.type) },
                { label: 'Lot Size', value: property.lotSize ? `${property.lotSize.toLocaleString()} sqm` : null },
                { label: 'Floor Area', value: property.floorArea ? `${property.floorArea} sqm` : null },
                { label: 'Bedrooms', value: property.features?.bedrooms },
                { label: 'Bathrooms', value: property.features?.bathrooms },
                { label: 'Garage', value: property.features?.garage },
                { label: 'Status', value: property.status.charAt(0).toUpperCase() + property.status.slice(1) },
                { label: 'Year Built', value: property.features?.yearBuilt },
              ]
                .filter((d) => d.value !== null && d.value !== undefined)
                .map(({ label, value }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <dt className="text-neutral-500">{label}</dt>
                    <dd className="font-medium text-neutral-800">{value}</dd>
                  </div>
                ))}
            </dl>
          </div>

          {/* Back to listings */}
          <Link href="/properties" className="btn-ghost flex items-center justify-center gap-2 w-full border border-neutral-200 rounded-xl py-3 text-sm">
            ← Back to All Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
