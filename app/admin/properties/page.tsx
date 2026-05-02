'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getProperties, deleteProperty, updateProperty } from '@/services/propertyService';
import type { Property } from '@/types';
import { formatPrice, cn, PLACEHOLDER_IMAGE } from '@/lib/utils';
import { PlusCircle, Edit2, Trash2, Eye, EyeOff, Star, StarOff, Search } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    getProperties({}, 100)
      .then(({ properties: p }) => setProperties(p))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (p: Property) => {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    setDeleting(p.id);
    try {
      await deleteProperty(p.id);
      setProperties((prev) => prev.filter((x) => x.id !== p.id));
      toast.success('Property deleted');
    } catch {
      toast.error('Failed to delete property');
    } finally {
      setDeleting(null);
    }
  };

  const toggleAvailable = async (p: Property) => {
    try {
      await updateProperty(p.id, { isAvailable: !p.isAvailable });
      setProperties((prev) => prev.map((x) => x.id === p.id ? { ...x, isAvailable: !x.isAvailable } : x));
      toast.success(`Property ${!p.isAvailable ? 'shown' : 'hidden'}`);
    } catch {
      toast.error('Failed to update property');
    }
  };

  const toggleFeatured = async (p: Property) => {
    try {
      await updateProperty(p.id, { isFeatured: !p.isFeatured });
      setProperties((prev) => prev.map((x) => x.id === p.id ? { ...x, isFeatured: !x.isFeatured } : x));
      toast.success(`${!p.isFeatured ? 'Marked as featured' : 'Removed from featured'}`);
    } catch {
      toast.error('Failed to update property');
    }
  };

  const filtered = properties.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.location.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-neutral-900">Properties</h1>
          <p className="text-neutral-500 mt-1">{properties.length} total listings</p>
        </div>
        <Link href="/admin/properties/new" className="btn-primary flex items-center gap-2">
          <PlusCircle size={18} />
          Add Property
        </Link>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          placeholder="Search properties..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input pl-10"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        {loading ? (
          <div className="p-8 space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-16 h-12 shimmer rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-1/2 shimmer rounded" />
                  <div className="h-3 w-1/3 shimmer rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-16 text-center text-neutral-400">
            <p className="font-semibold text-neutral-600">No properties found</p>
            {search && <button onClick={() => setSearch('')} className="text-brand-600 text-sm mt-2 hover:underline">Clear search</button>}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-100">
                <tr>
                  <th className="text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider px-5 py-3.5">Property</th>
                  <th className="text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider px-4 py-3.5">Price</th>
                  <th className="text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider px-4 py-3.5 hidden md:table-cell">Type</th>
                  <th className="text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider px-4 py-3.5 hidden lg:table-cell">Status</th>
                  <th className="text-right text-xs font-semibold text-neutral-500 uppercase tracking-wider px-5 py-3.5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
                {filtered.map((p) => {
                  const img = p.images?.[0]?.url || PLACEHOLDER_IMAGE;
                  return (
                    <tr key={p.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-14 h-10 rounded-lg overflow-hidden shrink-0 bg-neutral-100">
                            <Image src={img} alt={p.title} fill className="object-cover" sizes="56px" onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER_IMAGE; }} />
                          </div>
                          <div>
                            <div className="font-medium text-sm text-neutral-900 line-clamp-1 max-w-[200px]">{p.title}</div>
                            <div className="text-xs text-neutral-500">{p.location.city}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="font-semibold text-brand-700 text-sm">{formatPrice(p.price)}</span>
                      </td>
                      <td className="px-4 py-4 hidden md:table-cell">
                        <span className="text-xs text-neutral-600 capitalize">{p.type}</span>
                      </td>
                      <td className="px-4 py-4 hidden lg:table-cell">
                        <span className={cn('badge text-xs', p.isAvailable ? 'bg-emerald-100 text-emerald-700' : 'bg-neutral-100 text-neutral-500')}>
                          {p.isAvailable ? 'Visible' : 'Hidden'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => toggleFeatured(p)}
                            title={p.isFeatured ? 'Remove from featured' : 'Mark as featured'}
                            className={cn('p-2 rounded-lg transition-colors', p.isFeatured ? 'text-amber-500 bg-amber-50 hover:bg-amber-100' : 'text-neutral-400 hover:text-amber-500 hover:bg-amber-50')}
                          >
                            {p.isFeatured ? <Star size={15} fill="currentColor" /> : <StarOff size={15} />}
                          </button>
                          <button
                            onClick={() => toggleAvailable(p)}
                            title={p.isAvailable ? 'Hide' : 'Show'}
                            className="p-2 rounded-lg text-neutral-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                          >
                            {p.isAvailable ? <Eye size={15} /> : <EyeOff size={15} />}
                          </button>
                          <Link href={`/admin/properties/${p.id}`} className="p-2 rounded-lg text-neutral-400 hover:text-brand-600 hover:bg-brand-50 transition-colors">
                            <Edit2 size={15} />
                          </Link>
                          <button
                            onClick={() => handleDelete(p)}
                            disabled={deleting === p.id}
                            className="p-2 rounded-lg text-neutral-400 hover:text-rose-500 hover:bg-rose-50 transition-colors disabled:opacity-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
