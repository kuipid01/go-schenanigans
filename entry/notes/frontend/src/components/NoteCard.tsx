import { Link } from 'react-router-dom'
import { CheckCircle2, Circle, Eye, FileText, Trash2 } from 'lucide-react'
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
    <article className="group rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={[
                'grid h-8 w-8 place-items-center rounded-md',
                note.completed ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600',
              ].join(' ')}
            >
              {note.completed ? <CheckCircle2 size={17} /> : <FileText size={17} />}
            </span>
            <h2 className="break-words text-lg font-semibold text-slate-950">{note.title}</h2>
            <span
              className={[
                'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium',
                note.completed
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
              ].join(' ')}
            >
              {note.completed ? <CheckCircle2 size={13} /> : <Circle size={13} />}
              {note.completed ? 'Completed' : 'Open'}
            </span>
          </div>
          <p className="mt-4 break-words text-sm leading-6 text-slate-600">
            {truncate(note.content)}
          </p>
        </div>
        <div className="flex shrink-0 gap-2 sm:opacity-90 sm:transition sm:group-hover:opacity-100">
          <Link
            to={`/notes/${note.id}`}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <Eye size={16} />
            View
          </Link>
          <button
            type="button"
            onClick={() => onDelete(note.id)}
            disabled={isDeleting}
            className="inline-flex items-center gap-2 rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-red-300"
          >
            <Trash2 size={16} />
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </article>
  )
}
