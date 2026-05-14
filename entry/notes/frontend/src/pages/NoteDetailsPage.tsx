import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft, CheckCircle2, Circle, FileText, Paperclip, Trash2 } from 'lucide-react'
import { deleteNote, getNote } from '../api/notes'
import { Loader } from '../components/Loader'
import type { Note } from '../types/note'

const formatValue = (value?: string | boolean | null) => {
  if (!value || typeof value === 'boolean') {
    return 'Not set'
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

export function NoteDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [note, setNote] = useState<Note | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadNote = async () => {
      if (!id) {
        setError('Failed to load note')
        setIsLoading(false)
        return
      }

      try {
        setError('')
        setNote(await getNote(id))
      } catch (err) {
        console.error('Failed to load note', err)
        setError('Failed to load note')
      } finally {
        setIsLoading(false)
      }
    }

    void loadNote()
  }, [id])

  const handleDelete = async () => {
    if (!id) {
      return
    }

    try {
      setError('')
      setIsDeleting(true)
      await deleteNote(id)
      navigate('/')
    } catch (err) {
      console.error('Failed to delete note', err)
      setError('Failed to delete note')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/"
          className="inline-flex w-fit items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50"
        >
          <ArrowLeft size={16} />
          Back to notes
        </Link>
        {note ? (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="inline-flex w-fit items-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-red-300"
          >
            <Trash2 size={16} />
            {isDeleting ? 'Deleting...' : 'Delete Note'}
          </button>
        ) : null}
      </div>

      {error ? (
        <div className="flex items-center gap-3 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 shadow-sm">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      ) : null}

      {isLoading ? <Loader label="Loading note..." /> : null}

      {!isLoading && note ? (
        <article className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-5 sm:px-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-md bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200">
                <FileText size={20} />
              </span>
              <h1 className="break-words text-2xl font-semibold text-slate-950">{note.title}</h1>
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
          </div>

          <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_240px]">
            <div>
              <p className="whitespace-pre-wrap break-words text-base leading-8 text-slate-700">
                {note.content}
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">Completed at</p>
                <p className="mt-2 text-sm font-medium text-slate-800">
                  {formatValue(note.completed_at)}
                </p>
              </div>

              {note.file ? (
                <div className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                  <p className="inline-flex items-center gap-2 font-semibold text-slate-950">
                    <Paperclip size={16} />
                    File
                  </p>
                  <p className="mt-2 break-words leading-6">{note.file}</p>
                  <p className="mt-2 text-slate-500">{note.file_type || 'Unknown file type'}</p>
                </div>
              ) : null}
            </div>
          </div>
        </article>
      ) : null}
    </section>
  )
}
