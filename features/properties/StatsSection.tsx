'use client';

import { useEffect, useState } from 'react';
import { getPropertiesStats } from '@/services/propertyService';
import { Building2, CheckCircle, Award, Users } from 'lucide-react';

export default function StatsSection() {
  const [stats, setStats] = useState({ total: 0, available: 0, sold: 0, featured: 0 });

  useEffect(() => {
    getPropertiesStats().then(setStats);
  }, []);

  const items = [
    { icon: Building2, value: stats.total + '+', label: 'Total Listings' },
    { icon: CheckCircle, value: stats.available + '+', label: 'Available Now' },
    { icon: Award, value: stats.featured + '+', label: 'Featured Properties' },
    { icon: Users, value: '200+', label: 'Happy Clients' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
      {items.map(({ icon: Icon, value, label }) => (
        <div key={label} className="text-center">
          <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Icon size={22} className="text-white" />
          </div>
          <div className="font-heading text-4xl font-bold text-white mb-1">{value}</div>
          <div className="text-brand-200 text-sm">{label}</div>
        </div>
      ))}
    </div>
  );
}
