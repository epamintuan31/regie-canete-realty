'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Map, Grid3X3, Building2 } from 'lucide-react';
import { useProperties } from '@/hooks/useProperties';
import PropertyCard from '@/components/property/PropertyCard';
import PropertyCardSkeleton from '@/components/property/PropertyCardSkeleton';
import FilterBar from '@/components/property/FilterBar';
import dynamic from 'next/dynamic';
import type { FilterOptions, Property } from '@/types';
import { cn } from '@/lib/utils';

const PropertiesMap = dynamic(() => import('@/components/property/PropertiesMap'), {
  ssr: false,
  loading: () => <div className="h-80 rounded-2xl shimmer" />,
});

interface PropertiesClientProps {
  initialFilters?: Record<string, string | undefined>;
}

export default function PropertiesClient({ initialFilters = {} }: PropertiesClientProps) {
  const [view, setView] = useState<'grid' | 'map'>('grid');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const startFilters: FilterOptions = {
    type: (initialFilters.type as FilterOptions['type']) || 'all',
    listingType: (initialFilters.listingType as FilterOptions['listingType']) || 'all',
    city: initialFilters.city,
    isFeatured: initialFilters.isFeatured === 'true' ? true : undefined,
    search: initialFilters.search,
    sortBy: 'newest',
  };

  const { properties, loading, hasMore, filters, updateFilters, resetFilters, loadMore } =
    useProperties(startFilters, 12);

  const { ref: loadMoreRef, inView } = useInView({ threshold: 0.1 });

  useEffect(() => {
    if (inView && hasMore && !loading) loadMore();
  }, [inView, hasMore, loading]);

  const isEmpty = !loading && properties.length === 0;

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <FilterBar
        filters={filters}
        onFilterChange={updateFilters}
        onReset={resetFilters}
        resultCount={properties.length}
      />

      {/* View toggle */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-neutral-500">
          {loading
            ? 'Loading properties...'
            : `${properties.length} ${properties.length === 1 ? 'property' : 'properties'}`}
        </div>
        <div className="flex items-center bg-white border border-neutral-200 rounded-xl p-1 gap-1">
          <button
            onClick={() => setView('grid')}
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all',
              view === 'grid' ? 'bg-brand-600 text-white shadow-sm' : 'text-neutral-500 hover:text-neutral-800'
            )}
            aria-label="Grid view"
          >
            <Grid3X3 size={15} />
            <span className="hidden sm:inline">Grid</span>
          </button>
          <button
            onClick={() => setView('map')}
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all',
              view === 'map' ? 'bg-brand-600 text-white shadow-sm' : 'text-neutral-500 hover:text-neutral-800'
            )}
            aria-label="Map view"
          >
            <Map size={15} />
            <span className="hidden sm:inline">Map</span>
          </button>
        </div>
      </div>

      {/* Map View */}
      {view === 'map' && (
        <div className="space-y-4">
          <PropertiesMap properties={properties} onSelectProperty={setSelectedProperty} />
          {selectedProperty && (
            <div className="animate-scale-in opacity-0" style={{ animationFillMode: 'forwards' }}>
              <PropertyCard property={selectedProperty} />
            </div>
          )}
        </div>
      )}

      {/* Grid View */}
      {view === 'grid' && (
        <>
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center py-24 text-neutral-400">
              <Building2 size={56} className="mb-4 opacity-30" />
              <p className="font-heading font-semibold text-xl text-neutral-600">No properties found</p>
              <p className="text-sm mt-2 text-center max-w-xs">
                Try adjusting your filters or search terms.
              </p>
              <button onClick={resetFilters} className="mt-6 btn-secondary text-sm">
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property, i) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  priority={i < 3}
                />
              ))}
              {loading && [...Array(3)].map((_, i) => <PropertyCardSkeleton key={`sk-${i}`} />)}
            </div>
          )}

          {/* Infinite scroll trigger */}
          {hasMore && !loading && (
            <div ref={loadMoreRef} className="h-10 flex items-center justify-center">
              <span className="text-sm text-neutral-400">Loading more...</span>
            </div>
          )}

          {!hasMore && properties.length > 0 && (
            <div className="text-center py-8 text-sm text-neutral-400">
              You've seen all {properties.length} properties
            </div>
          )}
        </>
      )}
    </div>
  );
}
