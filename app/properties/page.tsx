import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertiesClient from '@/features/properties/PropertiesClient';

export const metadata: Metadata = {
  title: 'Properties for Sale | Regie Cañete Real Estate',
  description:
    'Browse all available properties — houses, lots, and land for sale in Angeles City, Pampanga and surrounding areas.',
};

export default function PropertiesPage({
  searchParams,
}: {
  searchParams: Record<string, string | undefined>;
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-neutral-50 pt-[var(--nav-height)]">
        <div className="bg-brand-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-brand-200 text-sm font-medium tracking-widest uppercase mb-3">
              Browse Listings
            </div>
            <h1 className="font-heading text-4xl font-bold">All Properties</h1>
            <p className="text-brand-200 mt-2">
              Houses, lots, and land for sale in Pampanga
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <PropertiesClient initialFilters={searchParams} />
        </div>
      </main>
      <Footer />
    </>
  );
}
