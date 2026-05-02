import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';
import { notFound } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PropertyDetailClient from '@/features/properties/PropertyDetailClient';
import { getPropertyBySlug } from '@/services/propertyService';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // We can't call getPropertyBySlug on server without auth context easily,
  // so return generic meta
  return {
    title: `Property Details | Regie Cañete Real Estate`,
    description: `View property details and contact Regie Cañete for more information.`,
  };
}

export default function PropertyDetailPage({ params }: Props) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-neutral-50 pt-[var(--nav-height)]">
        <PropertyDetailClient slug={params.slug} />
      </main>
      <Footer />
    </>
  );
}
