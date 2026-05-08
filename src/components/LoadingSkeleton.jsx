export function CardSkeleton({ className = '' }) {
  return (
    <div className={`glass rounded-2xl p-5 ${className}`}>
      <div className="skeleton h-4 w-24 mb-4" />
      <div className="skeleton h-8 w-3/4 mb-3" />
      <div className="skeleton h-3 w-full mb-2" />
      <div className="skeleton h-3 w-5/6" />
    </div>
  )
}

export function StatSkeleton() {
  return (
    <div className="glass rounded-2xl p-5 flex items-center gap-4">
      <div className="skeleton w-12 h-12 rounded-xl flex-shrink-0" />
      <div className="flex-1">
        <div className="skeleton h-3 w-20 mb-2" />
        <div className="skeleton h-6 w-32" />
      </div>
    </div>
  )
}

export function MapSkeleton() {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="skeleton w-full h-96" />
    </div>
  )
}

export function NewsSkeleton() {
  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="skeleton w-full h-40" />
      <div className="p-4 space-y-2">
        <div className="skeleton h-3 w-20" />
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-4/5" />
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-3/4" />
      </div>
    </div>
  )
}

export function ChartSkeleton() {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="skeleton h-4 w-32 mb-4" />
      <div className="skeleton w-full h-48 rounded-xl" />
    </div>
  )
}
