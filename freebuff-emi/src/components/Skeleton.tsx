export function Skeleton({ }: { className?: string }) {
  return (
    <div
      className={`animate-shimmer rounded-card bg-[rgba(30,81,40,0.04)] ${className}`}
      aria-hidden="true"
    />
  );
}

export function SkeletonCard() {
  return (
    <div  aria-hidden="true">
      <Skeleton  />
      <div >
        <Skeleton  />
        <Skeleton  />
        <Skeleton  />
        <div >
          <Skeleton  />
          <Skeleton  />
        </div>
        <Skeleton  />
      </div>
    </div>
  );
}

export function SkeletonProductGrid({ count = 6 }: { count?: number }) {
  return (
    <div >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonProductDetail() {
  return (
    <div  aria-hidden="true">
      <div>
        <Skeleton  />
      </div>
      <div >
        <Skeleton  />
        <Skeleton  />
        <Skeleton  />
        <div >
          <Skeleton  />
          <Skeleton  />
          <Skeleton  />
          <Skeleton  />
        </div>
        <Skeleton  />
        <div >
          <Skeleton  />
          <Skeleton  />
          <Skeleton className="h-4 w-4/6" />
        </div>
      </div>
    </div>
  );
}
