export function NftCardSkeleton() {
  return (
    <div className="bg-surface p-3" aria-hidden="true">
      <div className="shimmer aspect-square" />
      <div className="shimmer mt-3 h-4 w-3/4" />
      <div className="shimmer mt-2 h-4 w-1/3" />
    </div>
  )
}