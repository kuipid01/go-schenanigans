import { Link } from 'react-router-dom'

export function EmptyState() {
  return (
    <div className="rounded-md border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
      <h2 className="text-base font-semibold text-slate-950">No notes yet</h2>
      <p className="mt-2 text-sm text-slate-600">Create your first note to verify the API flow.</p>
      <Link
        to="/create"
        className="mt-5 inline-flex rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Create Note
      </Link>
    </div>
  )
}
