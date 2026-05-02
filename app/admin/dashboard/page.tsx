'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getPropertiesStats, getProperties } from '@/services/propertyService';
import { Building2, CheckCircle, Award, PlusCircle, Star, ArrowRight, Eye } from 'lucide-react';
import type { Property } from '@/types';
import { formatPrice, cn } from '@/lib/utils';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ total: 0, available: 0, sold: 0, featured: 0 });
  const [recent, setRecent] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getPropertiesStats(),
      getProperties({ sortBy: 'newest' }, 5),
    ]).then(([s, { properties }]) => {
      setStats(s);
      setRecent(properties);
    }).finally(() => setLoading(false));
  }, []);

  const statCards = [
    { icon: Building2, label: 'Total Properties', value: stats.total, color: 'bg-blue-50 text-blue-600', href: '/admin/properties' },
    { icon: CheckCircle, label: 'Available', value: stats.available, color: 'bg-emerald-50 text-emerald-600', href: '/admin/properties?status=available' },
    { icon: Award, label: 'Featured', value: stats.featured, color: 'bg-amber-50 text-amber-600', href: '/admin/properties?featured=true' },
    { icon: Star, label: 'Sold', value: stats.sold, color: 'bg-rose-50 text-rose-600', href: '/admin/properties?status=sold' },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-neutral-900">Dashboard</h1>
          <p className="text-neutral-500 mt-1">Welcome back, Regie!</p>
        </div>
        <Link href="/admin/properties/new" className="btn-primary flex items-center gap-2">
          <PlusCircle size={18} />
          Add Property
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map(({ icon: Icon, label, value, color, href }) => (
          <Link
            key={label}
            href={href}
            className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5 group"
          >
            <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-4', color)}>
              <Icon size={22} />
            </div>
            <div className="font-heading text-3xl font-bold text-neutral-900">
              {loading ? <span className="inline-block w-8 h-8 shimmer rounded" /> : value}
            </div>
            <div className="text-sm text-neutral-500 mt-1">{label}</div>
            <div className="flex items-center gap-1 text-xs text-brand-600 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              View all <ArrowRight size={12} />
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-2xl p-6 shadow-card">
        <h2 className="font-heading font-bold text-lg mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { href: '/admin/properties/new', icon: PlusCircle, label: 'New Property', color: 'text-brand-600 bg-brand-50 hover:bg-brand-100' },
            { href: '/admin/properties', icon: Building2, label: 'All Properties', color: 'text-neutral-600 bg-neutral-50 hover:bg-neutral-100' },
            { href: '/admin/gallery', icon: Star, label: 'Manage Gallery', color: 'text-amber-600 bg-amber-50 hover:bg-amber-100' },
            { href: '/', icon: Eye, label: 'View Site', color: 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100', external: true },
          ].map(({ href, icon: Icon, label, color, external }) => (
            <Link
              key={href}
              href={href}
              target={external ? '_blank' : undefined}
              className={cn('flex flex-col items-center gap-3 p-4 rounded-xl transition-colors text-center', color)}
            >
              <Icon size={22} />
              <span className="text-sm font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Listings */}
      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-neutral-100">
          <h2 className="font-heading font-bold text-lg">Recent Listings</h2>
          <Link href="/admin/properties" className="text-sm text-brand-600 hover:underline">
            View all →
          </Link>
        </div>
        {loading ? (
          <div className="p-6 space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 shimmer rounded-xl" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-3/4 shimmer rounded" />
                  <div className="h-3 w-1/2 shimmer rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : recent.length === 0 ? (
          <div className="p-12 text-center text-neutral-400">
            <Building2 size={40} className="mx-auto mb-3 opacity-30" />
            <p>No properties yet. Add your first one!</p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-50">
            {recent.map((p) => (
              <div key={p.id} className="flex items-center gap-4 p-5 hover:bg-neutral-50 transition-colors">
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center shrink-0">
                  <Building2 size={20} className="text-brand-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-neutral-900 truncate">{p.title}</div>
                  <div className="text-xs text-neutral-500">{p.location.city} • {formatPrice(p.price)}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={cn('badge text-xs', p.isAvailable ? 'bg-emerald-100 text-emerald-700' : 'bg-neutral-100 text-neutral-500')}>
                    {p.isAvailable ? 'Active' : 'Hidden'}
                  </span>
                  <Link href={`/admin/properties/${p.id}`} className="text-xs text-brand-600 hover:underline px-2">
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
