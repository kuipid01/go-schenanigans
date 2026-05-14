export type Note = {
  id: string
  title: string
  content: string
  completed: boolean
  completed_at: boolean | string | null
  file?: string | null
  file_type: string
  created_at?: string
}

export type CreateNoteData = {
  title: string
  content: string
  completed: boolean
  completed_at: boolean
  file: string | null
  file_type: string
}

export type ApiNote = Partial<Note> & {
  ID?: string | number
  Id?: string | number
  id?: string | number
  FileSrc?: string | null
  FileType?: string
  CompletedAt?: string | boolean | null
}
