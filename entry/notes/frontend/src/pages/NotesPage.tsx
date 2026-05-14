import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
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

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-950">All notes</h1>
          <p className="mt-1 text-sm text-slate-600">Create, inspect, and delete backend notes.</p>
        </div>
        <Link
          to="/create"
          className="inline-flex w-fit rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Create Note
        </Link>
      </div>

      {error ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {isLoading ? <Loader label="Loading notes..." /> : null}

      {!isLoading && notes.length === 0 ? <EmptyState /> : null}

      {!isLoading && notes.length > 0 ? (
        <div className="grid gap-4">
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
