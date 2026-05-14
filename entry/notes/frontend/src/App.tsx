import { Navigate, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { CreateNotePage } from './pages/CreateNotePage'
import { NoteDetailsPage } from './pages/NoteDetailsPage'
import { NotesPage } from './pages/NotesPage'

export function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        <Routes>
          <Route path="/" element={<NotesPage />} />
          <Route path="/create" element={<CreateNotePage />} />
          <Route path="/notes/:id" element={<NoteDetailsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
