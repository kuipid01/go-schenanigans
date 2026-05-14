<div align="center">

# Notes Backend

**Go Fiber API for the Notes full-stack MVP.**

![Go](https://img.shields.io/badge/Go-1.26-00ADD8?style=for-the-badge&logo=go&logoColor=white)
![Fiber](https://img.shields.io/badge/Fiber-v3-111827?style=for-the-badge)
![GORM](https://img.shields.io/badge/GORM-ORM-38BDF8?style=for-the-badge)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

</div>

---

## Overview

This backend is a minimal Go Fiber API that powers the Notes frontend MVP. It exposes note routes for listing, creating, viewing, and deleting notes, backed by PostgreSQL through GORM.

The API is intentionally small and direct so the full stack can be validated quickly without authentication, pagination, editing, or extra infrastructure.

---

## Features

| Area | Support |
| --- | --- |
| Health check | Confirms the API is running |
| List notes | Returns all notes |
| Get note | Returns one note by ID |
| Create note | Inserts a note from JSON body |
| Delete note | Deletes a note by ID |
| Database | PostgreSQL via GORM |
| CORS | Enabled for frontend development |

---

## Tech Stack

| Tool | Purpose |
| --- | --- |
| Go | Backend language |
| Fiber v3 | HTTP server and routing |
| GORM | ORM and migrations |
| PostgreSQL | Database |
| godotenv | Local `.env` loading |

---

## Project Structure

```txt
backend/
  cmd/
    api/
      main.go                 # App entrypoint

  internals/
    handlers/
      health.handlers.go      # Health route handler
      notes.handlers.go       # Notes route handlers

    models/
      notes.model.go          # Note model

    repository/
      notes.repository.go     # Database operations

    routes/
      routes.go               # API route registration

    services/
      db.services.go          # Database initialization

  .env
  go.mod
  go.sum
```

---

## Environment

The backend loads environment variables from `.env`.

Current local example:

```env
PORT=1000
DATABASE_URL=postgres://mac@localhost:5432/notes_app?sslmode=disable
```

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | HTTP server port. Defaults to `1000` if missing. |
| `DATABASE_URL` | Yes | PostgreSQL connection string used by GORM. |

> The frontend should point to `http://localhost:1000/api` when the backend runs on port `1000`.

---

## Getting Started

Install Go dependencies:

```bash
go mod download
```

Start PostgreSQL and make sure the database in `DATABASE_URL` exists:

```bash
createdb notes_app
```

Run the API:

```bash
go run ./cmd/api
```

Expected local server:

```txt
http://localhost:1000
```

---

## API Routes

All API routes are prefixed with `/api`.

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/healths` | Health check |
| `GET` | `/api/notes` | List all notes |
| `GET` | `/api/notes/:id` | Get one note |
| `POST` | `/api/notes` | Create a note |
| `DELETE` | `/api/notes/:id` | Delete a note |

---

## Note Model

```go
type Note struct {
    ID          uint       `json:"id" gorm:"primaryKey;autoIncrement;not null"`
    Title       string     `json:"title"`
    Content     string     `json:"content"`
    Completed   bool       `json:"completed"`
    CompletedAt *time.Time `json:"completed_at"`
    FileSrc     *string    `json:"file"`
    FileType    string     `json:"file_type"`
}
```

---

## Request Examples

### Health Check

```bash
curl http://localhost:1000/api/healths
```

Response:

```json
{
  "success": true,
  "message": "API RUNNING "
}
```

### Get All Notes

```bash
curl http://localhost:1000/api/notes
```

Response:

```json
{
  "success": true,
  "note": [
    {
      "id": 1,
      "title": "Test",
      "content": "Hello",
      "completed": false,
      "completed_at": null,
      "file": null,
      "file_type": ""
    }
  ]
}
```

### Get One Note

```bash
curl http://localhost:1000/api/notes/1
```

Response:

```json
{
  "success": true,
  "note": {
    "id": 1,
    "title": "Test",
    "content": "Hello",
    "completed": false,
    "completed_at": null,
    "file": null,
    "file_type": ""
  }
}
```

### Create Note

```bash
curl -X POST http://localhost:1000/api/notes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Note",
    "content": "Some content",
    "completed": false,
    "completed_at": false,
    "file": null,
    "file_type": ""
  }'
```

Response:

```json
{
  "success": true,
  "note": null
}
```

### Delete Note

```bash
curl -X DELETE http://localhost:1000/api/notes/1
```

Response:

```json
{
  "success": true,
  "note": "Note deleted "
}
```

---

## Database Behavior

The backend calls:

```go
db.AutoMigrate(&models.Note{})
```

This automatically creates or updates the `notes` table based on the GORM model.

> `completed_at` is stored as a nullable timestamp in the database. The create handler accepts the frontend MVP payload with `completed_at: false`, but it does not currently set a completion timestamp.

---

## Development Workflow

Run backend checks:

```bash
go test ./...
```

Format Go files:

```bash
gofmt -w cmd internals
```

Run the full local stack:

```bash
# Terminal 1
cd backend
go run ./cmd/api

# Terminal 2
cd ../frontend
npm run dev
```

---

## Current Non-Goals

- Authentication
- Editing notes
- Pagination
- Search
- File upload handling
- Request validation middleware
- Production deployment config
- Automated test suite

