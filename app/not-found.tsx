import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Home, Building2 } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center bg-neutral-50 pt-[var(--nav-height)]">
        <div className="text-center px-4">
          <div className="font-heading text-9xl font-bold text-brand-100 leading-none select-none">
            404
          </div>
          <h1 className="font-heading text-3xl font-bold text-neutral-800 mt-4 mb-3">
            Page Not Found
          </h1>
          <p className="text-neutral-500 max-w-md mx-auto mb-10">
            The page you're looking for doesn't exist or may have been moved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/" className="btn-primary flex items-center gap-2">
              <Home size={18} />
              Go Home
            </Link>
            <Link href="/properties" className="btn-secondary flex items-center gap-2">
              <Building2 size={18} />
              View Properties
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
