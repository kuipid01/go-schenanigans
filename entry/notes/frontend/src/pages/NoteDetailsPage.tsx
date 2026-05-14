import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deleteNote, getNote } from '../api/notes'
import { Loader } from '../components/Loader'
import type { Note } from '../types/note'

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
    <section className="mx-auto max-w-3xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="text-sm font-medium text-slate-600 hover:text-slate-950">
          Back to notes
        </Link>
        {note ? (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="w-fit rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-red-300"
          >
            {isDeleting ? 'Deleting...' : 'Delete Note'}
          </button>
        ) : null}
      </div>

      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {isLoading ? <Loader label="Loading note..." /> : null}

      {!isLoading && note ? (
        <article className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="break-words text-2xl font-semibold text-slate-950">{note.title}</h1>
            <span
              className={[
                'rounded-full px-2.5 py-1 text-xs font-medium',
                note.completed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700',
              ].join(' ')}
            >
              {note.completed ? 'Completed' : 'Open'}
            </span>
          </div>

          <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
            {note.content}
          </p>

          {note.file ? (
            <div className="mt-6 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
              <p className="font-medium text-slate-950">File</p>
              <p className="mt-1 break-words">{note.file}</p>
              <p className="mt-1 text-slate-500">{note.file_type || 'Unknown file type'}</p>
            </div>
          ) : null}
        </article>
      ) : null}
    </section>
  )
}
