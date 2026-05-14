import { Link } from 'react-router-dom'
import { Plus, StickyNote } from 'lucide-react'

export function EmptyState() {
  return (
    <div className="rounded-md border border-dashed border-slate-300 bg-white px-6 py-12 text-center shadow-sm">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-md bg-indigo-50 text-indigo-600">
        <StickyNote size={22} />
      </div>
      <h2 className="mt-5 text-base font-semibold text-slate-950">No notes yet</h2>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-600">
        Start with one focused note. It will appear here as soon as the API confirms it.
      </p>
      <Link
        to="/create"
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-slate-800"
      >
        <Plus size={16} />
        Create Note
      </Link>
    </div>
  )
}
