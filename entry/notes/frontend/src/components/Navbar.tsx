import { Link, NavLink } from 'react-router-dom'
import { Plus, StickyNote } from 'lucide-react'

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-base font-semibold text-slate-950">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-slate-950 text-white shadow-sm">
            <StickyNote size={18} strokeWidth={2.2} />
          </span>
          Notes
        </Link>
        <NavLink
          to="/create"
          className={({ isActive }) =>
            [
              'inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium shadow-sm transition',
              isActive
                ? 'bg-slate-950 text-white'
                : 'border border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50',
            ].join(' ')
          }
        >
          <Plus size={16} />
          Create Note
        </NavLink>
      </nav>
    </header>
  )
}
