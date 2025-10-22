import { Search } from "lucide-react"

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Search size={32} className="text-muted-foreground" aria-hidden="true" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">No results found</h3>
      <p className="text-sm text-muted-foreground text-center max-w-md">
        Try adjusting your search or filters to find what you're looking for.
      </p>
    </div>
  )
}
