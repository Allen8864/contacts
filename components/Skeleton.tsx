export default function Skeleton() {
  return (
    <div className="bg-card rounded-2xl shadow-sm ring-1 ring-border p-4 animate-pulse">
      {/* Avatar skeleton */}
      <div className="flex justify-center mb-3">
        <div className="w-16 h-16 rounded-full bg-muted" />
      </div>

      {/* Name skeleton */}
      <div className="h-6 bg-muted rounded mb-2 mx-auto w-3/4" />

      {/* Contact details skeleton */}
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <div className="w-4 h-4 bg-muted rounded mt-0.5" />
          <div className="h-4 bg-muted rounded flex-1" />
        </div>
        <div className="flex items-start gap-2">
          <div className="w-4 h-4 bg-muted rounded mt-0.5" />
          <div className="h-4 bg-muted rounded flex-1" />
        </div>
        <div className="flex items-start gap-2">
          <div className="w-4 h-4 bg-muted rounded mt-0.5" />
          <div className="h-4 bg-muted rounded flex-1" />
        </div>
      </div>

      {/* Company and city skeleton */}
      <div className="mt-3 pt-3 border-t border-border space-y-2">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 bg-muted rounded" />
          <div className="h-5 bg-muted rounded w-2/3" />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 bg-muted rounded" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
      </div>
    </div>
  )
}
