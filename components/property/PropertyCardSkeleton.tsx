import { cn } from '@/lib/utils';

export default function PropertyCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('card overflow-hidden', className)}>
      {/* Image skeleton */}
      <div className="aspect-[4/3] shimmer" />
      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        <div className="h-7 w-32 shimmer rounded-lg" />
        <div className="h-5 w-full shimmer rounded-lg" />
        <div className="h-4 w-3/4 shimmer rounded-lg" />
        <div className="h-4 w-2/4 shimmer rounded-lg" />
        <div className="pt-3 border-t border-neutral-100 flex gap-4">
          <div className="h-4 w-16 shimmer rounded" />
          <div className="h-4 w-16 shimmer rounded" />
          <div className="h-4 w-12 shimmer rounded" />
        </div>
      </div>
    </div>
  );
}
