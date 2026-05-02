'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertyCard from '@/components/property/PropertyCard';
import PropertyCardSkeleton from '@/components/property/PropertyCardSkeleton';
import { useFavorites } from '@/hooks/useFavorites';
import { getPropertyById } from '@/services/propertyService';
import type { Property } from '@/types';
import { Heart, Building2 } from 'lucide-react';
import Link from 'next/link';

export default function FavoritesPage() {
  const { favorites, clearFavorites } = useFavorites();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (favorites.length === 0) {
      setLoading(false);
      return;
    }
    setLoading(true);
    Promise.all(favorites.map((id) => getPropertyById(id)))
      .then((results) => setProperties(results.filter(Boolean) as Property[]))
      .finally(() => setLoading(false));
  }, [favorites]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-neutral-50 pt-[var(--nav-height)]">
        <div className="bg-brand-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
            <div>
              <div className="text-brand-200 text-sm font-medium tracking-widest uppercase mb-3">
                My Collection
              </div>
              <h1 className="font-heading text-4xl font-bold">Saved Properties</h1>
              <p className="text-brand-200 mt-2">
                {favorites.length} {favorites.length === 1 ? 'property' : 'properties'} saved
              </p>
            </div>
            {favorites.length > 0 && (
              <button
                onClick={clearFavorites}
                className="text-brand-200 hover:text-white text-sm border border-brand-400 hover:border-brand-200 px-4 py-2 rounded-xl transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => <PropertyCardSkeleton key={i} />)}
            </div>
          ) : favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mb-6">
                <Heart size={36} className="text-rose-300" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-neutral-700 mb-3">No saved properties</h2>
              <p className="text-neutral-500 mb-8 max-w-md">
                Tap the heart icon on any property to save it here for easy reference.
              </p>
              <Link href="/properties" className="btn-primary">
                Browse Properties
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              <div className="mt-10 text-center">
                <Link href="/properties" className="btn-secondary">
                  <Building2 size={18} className="mr-2 inline" />
                  Browse More Properties
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
