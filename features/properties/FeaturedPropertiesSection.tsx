'use client';

import { useFeaturedProperties } from '@/hooks/useProperties';
import PropertyCard from '@/components/property/PropertyCard';
import PropertyCardSkeleton from '@/components/property/PropertyCardSkeleton';
import { Building2 } from 'lucide-react';

export default function FeaturedPropertiesSection() {
  const { properties, loading } = useFeaturedProperties(6);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <PropertyCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-neutral-400">
        <Building2 size={48} className="mb-4 opacity-40" />
        <p className="font-semibold text-lg text-neutral-600">No featured properties yet</p>
        <p className="text-sm mt-1">Check back soon for new listings</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property, i) => (
        <PropertyCard
          key={property.id}
          property={property}
          priority={i < 3}
          className={`animate-delay-${Math.min(i * 100, 500)}`}
        />
      ))}
    </div>
  );
}
