import { Link } from 'react-router-dom'
import type { Note } from '../types/note'

type Props = {
  note: Note
  onDelete: (id: string) => void
  isDeleting?: boolean
}

const truncate = (value: string, maxLength = 120) => {
  if (value.length <= maxLength) {
    return value
  }

  return `${value.slice(0, maxLength).trim()}...`
}

export function NoteCard({ note, onDelete, isDeleting = false }: Props) {
  return (
    <article className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="break-words text-lg font-semibold text-slate-950">{note.title}</h2>
            <span
              className={[
                'rounded-full px-2.5 py-1 text-xs font-medium',
                note.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700',
              ].join(' ')}
            >
              {note.completed ? 'Completed' : 'Open'}
            </span>
          </div>
          <p className="mt-3 break-words text-sm leading-6 text-slate-600">
            {truncate(note.content)}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link
            to={`/notes/${note.id}`}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            View
          </Link>
          <button
            type="button"
            onClick={() => onDelete(note.id)}
            disabled={isDeleting}
            className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-red-300"
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </article>
  )
}
