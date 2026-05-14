import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle2, FileText, Plus, RefreshCw } from 'lucide-react'
import { EmptyState } from '../components/EmptyState'
import { Loader } from '../components/Loader'
import { NoteCard } from '../components/NoteCard'
import { deleteNote, getNotes } from '../api/notes'
import type { Note } from '../types/note'

export function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadNotes = async () => {
      try {
        setError('')
        setNotes(await getNotes())
      } catch (err) {
        console.error('Failed to load notes', err)
        setError('Failed to load notes')
      } finally {
        setIsLoading(false)
      }
    }

    void loadNotes()
  }, [])

  const handleDelete = async (id: string) => {
    try {
      setError('')
      setDeletingId(id)
      await deleteNote(id)
      setNotes((currentNotes) => currentNotes.filter((note) => note.id !== id))
    } catch (err) {
      console.error('Failed to delete note', err)
      setError('Failed to delete note')
    } finally {
      setDeletingId(null)
    }
  }

  const completedCount = notes.filter((note) => note.completed).length
  const openCount = notes.length - completedCount

  return (
    <section className="space-y-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-indigo-700">Workspace</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-950">Notes</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            A tidy command center for the notes flowing through your Go Fiber API.
          </p>
        </div>
        <Link
          to="/create"
          className="inline-flex w-fit items-center gap-2 rounded-md bg-slate-950 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
        >
          <Plus size={16} />
          Create Note
        </Link>
      </div>

      {!isLoading && notes.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600">Total</p>
              <FileText size={18} className="text-indigo-600" />
            </div>
            <p className="mt-3 text-2xl font-semibold text-slate-950">{notes.length}</p>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600">Open</p>
              <RefreshCw size={18} className="text-amber-600" />
            </div>
            <p className="mt-3 text-2xl font-semibold text-slate-950">{openCount}</p>
          </div>
          <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-600">Completed</p>
              <CheckCircle2 size={18} className="text-emerald-600" />
            </div>
            <p className="mt-3 text-2xl font-semibold text-slate-950">{completedCount}</p>
          </div>
        </div>
      ) : null}

      {error ? (
        <div className="flex items-center gap-3 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 shadow-sm">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      ) : null}

      {isLoading ? <Loader label="Loading notes..." /> : null}

      {!isLoading && notes.length === 0 ? <EmptyState /> : null}

      {!isLoading && notes.length > 0 ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={handleDelete}
              isDeleting={deletingId === note.id}
            />
          ))}
        </div>
      ) : null}
    </section>
  )
}
