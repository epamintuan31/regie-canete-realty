'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="text-center px-4 max-w-md">
        <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle size={36} className="text-rose-500" />
        </div>
        <h1 className="font-heading text-3xl font-bold text-neutral-800 mb-3">
          Something went wrong
        </h1>
        <p className="text-neutral-500 mb-8">
          An unexpected error occurred. Please try refreshing the page.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button onClick={reset} className="btn-primary flex items-center gap-2">
            <RefreshCw size={17} />
            Try Again
          </button>
          <Link href="/" className="btn-secondary">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
