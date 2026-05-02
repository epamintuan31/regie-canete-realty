export default function Loading() {
  return (
    <div className="min-h-screen bg-neutral-50 pt-[var(--nav-height)]">
      <div className="h-48 shimmer" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-card">
              <div className="aspect-[4/3] shimmer" />
              <div className="p-4 space-y-3">
                <div className="h-7 w-28 shimmer rounded-lg" />
                <div className="h-5 w-full shimmer rounded-lg" />
                <div className="h-4 w-3/4 shimmer rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
