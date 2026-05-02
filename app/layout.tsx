import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://regiecanete.com'),
  title: {
    default: 'Regie Cañete Real Estate | Premium Properties in Pampanga',
    template: '%s | Regie Cañete Real Estate',
  },
  description:
    'Discover premium houses, lots, and land for sale in Angeles City, Pampanga and surrounding areas. Trusted real estate agent — Regie Cañete.',
  keywords: [
    'real estate Philippines',
    'house for sale Angeles City',
    'lot for sale Pampanga',
    'Regie Cañete real estate',
    'property Philippines',
  ],
  authors: [{ name: 'Regie Cañete' }],
  creator: 'Regie Cañete',
  openGraph: {
    type: 'website',
    locale: 'en_PH',
    url: 'https://regiecanete.com',
    siteName: 'Regie Cañete Real Estate',
    title: 'Regie Cañete Real Estate | Premium Properties in Pampanga',
    description: 'Discover premium houses, lots, and land for sale in Angeles City, Pampanga.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Regie Cañete Real Estate',
    description: 'Premium Properties in Pampanga, Philippines',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-neutral-50 text-neutral-900 antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              fontFamily: "'DM Sans', system-ui, sans-serif",
              borderRadius: '10px',
              fontSize: '14px',
            },
          }}
        />
      </body>
    </html>
  );
}
