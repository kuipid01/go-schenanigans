# Notes App Frontend MVP

Minimal React + TypeScript frontend for the Go Fiber notes API.

## Stack

- React
- TypeScript
- Vite
- TailwindCSS
- React Router
- Axios

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

The frontend defaults to:

```env
VITE_API_URL=http://localhost:3000/api
```

Update `.env` if your backend uses a different host, port, or route prefix.

## Backend

From the backend folder:

```bash
cd ../backend
go run ./cmd/api
```

This moved backend currently listens on `http://localhost:3000` and exposes note routes under `/api/notes`.

## Routes

- `/` lists all notes
- `/create` creates a note
- `/notes/:id` displays one note

## Notes

The API client accepts both the PRD response shape and the existing backend envelope shape:

- `GET /notes` returning an array
- `GET /notes` returning `{ "success": true, "note": [...] }`
- `GET /notes/:id` returning `{ "success": true, "note": {...} }`
