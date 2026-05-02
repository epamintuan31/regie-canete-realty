'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { Property, FilterOptions } from '@/types';
import { getProperties, getFeaturedProperties } from '@/services/propertyService';
import type { DocumentSnapshot } from 'firebase/firestore';

export function useProperties(initialFilters: FilterOptions = {}, pageSize = 12) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState<FilterOptions>(initialFilters);
  const lastDocRef = useRef<DocumentSnapshot | null>(null);

  const fetchProperties = useCallback(
    async (reset = false) => {
      setLoading(true);
      setError(null);
      try {
        const lastDoc = reset ? undefined : lastDocRef.current ?? undefined;
        const result = await getProperties(filters, pageSize, lastDoc);
        if (reset) {
          setProperties(result.properties);
        } else {
          setProperties((prev) => [...prev, ...result.properties]);
        }
        lastDocRef.current = result.lastDoc;
        setHasMore(result.properties.length === pageSize);
      } catch {
        setError('Failed to load properties. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [filters, pageSize]
  );

  useEffect(() => {
    lastDocRef.current = null;
    fetchProperties(true);
  }, [filters]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) fetchProperties(false);
  }, [loading, hasMore, fetchProperties]);

  const updateFilters = useCallback((newFilters: Partial<FilterOptions>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({});
  }, []);

  return {
    properties,
    loading,
    error,
    hasMore,
    filters,
    updateFilters,
    resetFilters,
    loadMore,
    refetch: () => fetchProperties(true),
  };
}

export function useFeaturedProperties(count = 6) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProperties(count)
      .then(setProperties)
      .finally(() => setLoading(false));
  }, [count]);

  return { properties, loading };
}
