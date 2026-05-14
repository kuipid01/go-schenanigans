<div align="center">

# Notes Frontend

**A premium React + TypeScript notes UI for the Go Fiber API.**

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

---

## Overview

This frontend is the MVP client for the Notes full-stack project. It proves the full CRUD flow against the Go Fiber backend while keeping the architecture simple, fast, and easy to extend.

The UI has been styled as a polished workspace experience with a sticky navigation bar, dashboard metrics, premium note cards, refined forms, responsive layouts, and clear loading/error/empty states.

---

## Features

| Area | Support |
| --- | --- |
| List notes | Fetches and renders all notes from the backend |
| Create note | Validated form with title, content, and completed status |
| View note | Detail route for a single note |
| Delete note | Delete from list and detail views |
| Loading states | Shown for initial fetch, create, and delete actions |
| Error handling | User-facing errors with detailed console logs |
| Responsive UI | Works across mobile and desktop layouts |

---

## Tech Stack

| Tool | Purpose |
| --- | --- |
| React | Component-based frontend UI |
| TypeScript | Static typing |
| Vite | Local dev server and production build |
| TailwindCSS | Utility-first styling |
| React Router | Client-side routing |
| Axios | HTTP client |
| Lucide React | UI icons |

---

## Project Structure

```txt
src/
  api/
    client.ts          # Axios instance
    notes.ts           # Notes API wrapper

  components/
    EmptyState.tsx
    Loader.tsx
    Navbar.tsx
    NoteCard.tsx

  pages/
    CreateNotePage.tsx
    NoteDetailsPage.tsx
    NotesPage.tsx

  types/
    note.ts

  App.tsx
  main.tsx
  index.css
```

---

## Environment

Create a local `.env` file:

```bash
cp .env.example .env
```

Default value:

```env
VITE_API_URL=http://localhost:1000/api
```

> The backend routes are mounted under `/api`, so the frontend base URL should include `/api`.

---

## Getting Started

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Open the app:

```txt
http://127.0.0.1:5173/
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build production assets |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

---

## Routes

| Route | Page | Description |
| --- | --- | --- |
| `/` | Notes list | Shows all notes, stats, delete actions, and empty/error states |
| `/create` | Create note | Form for creating a new note |
| `/notes/:id` | Note details | Shows a single note with metadata and delete action |

---

## API Contract

The frontend calls these backend endpoints through `VITE_API_URL`:

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/notes` | Fetch all notes |
| `GET` | `/notes/:id` | Fetch one note |
| `POST` | `/notes` | Create a note |
| `DELETE` | `/notes/:id` | Delete a note |

Create payload:

```json
{
  "title": "My Note",
  "content": "Some content",
  "completed": false,
  "completed_at": false,
  "file": null,
  "file_type": ""
}
```

The API wrapper accepts both response styles:

```json
[
  { "id": "1", "title": "Test", "content": "Hello" }
]
```

and:

```json
{
  "success": true,
  "note": [
    { "id": 1, "title": "Test", "content": "Hello" }
  ]
}
```

---

## Backend Pairing

Run the backend in another terminal:

```bash
cd ../backend
go run ./cmd/api
```

Then run the frontend:

```bash
cd ../frontend
npm run dev
```

---

## Quality Checks

Run before handing off changes:

```bash
npm run lint
npm run build
```

Current verification status:

| Check | Status |
| --- | --- |
| TypeScript build | Passing |
| Vite production build | Passing |
| ESLint | Passing |

---

## Notes for Future Work

These are intentionally outside the MVP:

- Authentication
- Editing notes
- Search
- Pagination
- Drag and drop
- Global state libraries
- Dark mode
- Tests

