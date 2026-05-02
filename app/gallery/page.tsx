import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GalleryClient from '@/features/gallery/GalleryClient';

export const metadata: Metadata = {
  title: 'Gallery | Regie Cañete Real Estate',
  description: 'Browse our photo gallery of premium properties in Pampanga, Philippines.',
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-neutral-50 pt-[var(--nav-height)]">
        <div className="bg-brand-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-brand-200 text-sm font-medium tracking-widest uppercase mb-3">
              Photo Gallery
            </div>
            <h1 className="font-heading text-4xl font-bold">Property Gallery</h1>
            <p className="text-brand-200 mt-2">Explore our stunning collection of properties</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <GalleryClient />
        </div>
      </main>
      <Footer />
    </>
  );
}
