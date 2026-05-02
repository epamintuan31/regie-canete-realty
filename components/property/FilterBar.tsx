'use client';

import { useState, useCallback } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { cn, debounce } from '@/lib/utils';
import type { FilterOptions, PropertyType, ListingType } from '@/types';

interface FilterBarProps {
  filters: FilterOptions;
  onFilterChange: (filters: Partial<FilterOptions>) => void;
  onReset: () => void;
  resultCount?: number;
}

const propertyTypes: { value: PropertyType | 'all'; label: string }[] = [
  { value: 'all', label: 'All Types' },
  { value: 'house', label: 'House & Lot' },
  { value: 'land', label: 'Land' },
  { value: 'lot', label: 'Lot Only' },
  { value: 'condo', label: 'Condo' },
  { value: 'commercial', label: 'Commercial' },
];

const listingTypes: { value: ListingType | 'all'; label: string }[] = [
  { value: 'all', label: 'Buy & Rent' },
  { value: 'for_sale', label: 'For Sale' },
  { value: 'for_rent', label: 'For Rent' },
];

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'featured', label: 'Featured First' },
];

const priceRanges = [
  { label: 'Any Price', min: undefined, max: undefined },
  { label: 'Under ₱1M', min: undefined, max: 1_000_000 },
  { label: '₱1M–₱3M', min: 1_000_000, max: 3_000_000 },
  { label: '₱3M–₱5M', min: 3_000_000, max: 5_000_000 },
  { label: '₱5M–₱10M', min: 5_000_000, max: 10_000_000 },
  { label: 'Above ₱10M', min: 10_000_000, max: undefined },
];

export default function FilterBar({ filters, onFilterChange, onReset, resultCount }: FilterBarProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const debouncedSearch = useCallback(
    debounce((value: string) => {
      onFilterChange({ search: value || undefined });
    }, 400),
    [onFilterChange]
  );

  const hasActiveFilters =
    filters.search ||
    (filters.type && filters.type !== 'all') ||
    (filters.listingType && filters.listingType !== 'all') ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.city;

  return (
    <div className="bg-white rounded-2xl shadow-card p-4 space-y-4">
      {/* Search row */}
      <div className="flex gap-3 flex-wrap sm:flex-nowrap">
        <div className="relative flex-1 min-w-0">
          <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by title, city, address..."
            defaultValue={filters.search || ''}
            onChange={(e) => debouncedSearch(e.target.value)}
            className="input pl-10"
          />
        </div>

        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={cn(
            'flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200 shrink-0',
            showAdvanced
              ? 'border-brand-400 text-brand-700 bg-brand-50'
              : 'border-neutral-200 text-neutral-600 hover:border-brand-300 hover:text-brand-600'
          )}
        >
          <SlidersHorizontal size={16} />
          Filters
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-brand-600 ml-0.5" />
          )}
          <ChevronDown
            size={14}
            className={cn('transition-transform duration-200', showAdvanced && 'rotate-180')}
          />
        </button>

        {hasActiveFilters && (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-4 py-3 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-sm font-medium transition-colors shrink-0"
          >
            <X size={15} />
            Clear
          </button>
        )}
      </div>

      {/* Quick type filter pills */}
      <div className="flex gap-2 flex-wrap">
        {propertyTypes.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilterChange({ type: value })}
            className={cn(
              'px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border',
              (filters.type || 'all') === value
                ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                : 'border-neutral-200 text-neutral-600 hover:border-brand-300 hover:text-brand-600 bg-white'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Advanced filters */}
      {showAdvanced && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-neutral-100 animate-fade-in">
          {/* Listing Type */}
          <div>
            <label className="label">Listing Type</label>
            <select
              value={filters.listingType || 'all'}
              onChange={(e) => onFilterChange({ listingType: e.target.value as ListingType | 'all' })}
              className="input"
            >
              {listingTypes.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label className="label">Price Range</label>
            <select
              value={
                filters.minPrice !== undefined || filters.maxPrice !== undefined
                  ? `${filters.minPrice || ''}-${filters.maxPrice || ''}`
                  : 'any'
              }
              onChange={(e) => {
                const range = priceRanges.find(
                  (r) => `${r.min || ''}-${r.max || ''}` === e.target.value
                );
                if (range) {
                  onFilterChange({ minPrice: range.min, maxPrice: range.max });
                } else {
                  onFilterChange({ minPrice: undefined, maxPrice: undefined });
                }
              }}
              className="input"
            >
              {priceRanges.map(({ label, min, max }) => (
                <option key={label} value={`${min || ''}-${max || ''}`}>{label}</option>
              ))}
            </select>
          </div>

          {/* City */}
          <div>
            <label className="label">City / Location</label>
            <input
              type="text"
              placeholder="e.g. Angeles City"
              value={filters.city || ''}
              onChange={(e) => onFilterChange({ city: e.target.value || undefined })}
              className="input"
            />
          </div>

          {/* Sort */}
          <div>
            <label className="label">Sort By</label>
            <select
              value={filters.sortBy || 'newest'}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as FilterOptions['sortBy'] })}
              className="input"
            >
              {sortOptions.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Result count */}
      {resultCount !== undefined && (
        <div className="text-sm text-neutral-500 flex items-center justify-between pt-1">
          <span>
            {resultCount === 0 ? 'No properties found' : `${resultCount} ${resultCount === 1 ? 'property' : 'properties'} found`}
          </span>
          {hasActiveFilters && (
            <button onClick={onReset} className="text-brand-600 hover:underline text-xs">
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
