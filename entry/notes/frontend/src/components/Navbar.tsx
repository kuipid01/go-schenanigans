import { Link, NavLink } from 'react-router-dom'

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="text-lg font-semibold text-slate-950">
          Notes
        </Link>
        <NavLink
          to="/create"
          className={({ isActive }) =>
            [
              'rounded-md px-3 py-2 text-sm font-medium transition',
              isActive
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-800 hover:bg-slate-200',
            ].join(' ')
          }
        >
          Create Note
        </NavLink>
      </nav>
    </header>
  )
}
