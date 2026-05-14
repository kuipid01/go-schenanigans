import { apiClient } from './client'
import type { ApiNote, CreateNoteData, Note } from '../types/note'

type NotesEnvelope = {
  success?: boolean
  note?: ApiNote | ApiNote[]
  notes?: ApiNote[]
}

const normalizeNote = (note: ApiNote): Note => ({
  id: String(note.id ?? note.ID ?? note.Id ?? ''),
  title: note.title ?? '',
  content: note.content ?? '',
  completed: Boolean(note.completed),
  completed_at: note.completed_at ?? note.CompletedAt ?? false,
  file: note.file ?? note.FileSrc ?? null,
  file_type: note.file_type ?? note.FileType ?? '',
  created_at: note.created_at,
})

const unwrapNotes = (payload: ApiNote[] | NotesEnvelope): ApiNote[] => {
  if (Array.isArray(payload)) {
    return payload
  }

  if (Array.isArray(payload.note)) {
    return payload.note
  }

  if (Array.isArray(payload.notes)) {
    return payload.notes
  }

  return []
}

const unwrapNote = (payload: ApiNote | NotesEnvelope): ApiNote => {
  if ('note' in payload && payload.note && !Array.isArray(payload.note)) {
    return payload.note
  }

  return payload as ApiNote
}

export const getNotes = async (): Promise<Note[]> => {
  const response = await apiClient.get<ApiNote[] | NotesEnvelope>('/notes')
  return unwrapNotes(response.data).map(normalizeNote)
}

export const getNote = async (id: string): Promise<Note> => {
  const response = await apiClient.get<ApiNote | NotesEnvelope>(`/notes/${id}`)
  return normalizeNote(unwrapNote(response.data))
}

export const createNote = async (data: CreateNoteData): Promise<void> => {
  await apiClient.post('/notes', data)
}

export const deleteNote = async (id: string): Promise<void> => {
  await apiClient.delete(`/notes/${id}`)
}
