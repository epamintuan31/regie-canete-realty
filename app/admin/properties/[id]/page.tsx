'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { getPropertyById } from '@/services/propertyService';
import PropertyForm from '@/components/admin/PropertyForm';
import type { Property } from '@/types';

export default function EditPropertyPage({ params }: { params: { id: string } }) {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPropertyById(params.id)
      .then(setProperty)
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="p-8 space-y-6 max-w-4xl animate-pulse">
        <div className="h-8 w-48 bg-neutral-200 rounded" />
        <div className="bg-white rounded-2xl p-6 space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-10 bg-neutral-100 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="p-8 text-center">
        <p className="text-neutral-500">Property not found.</p>
      </div>
    );
  }

  return <PropertyForm property={property} />;
}
