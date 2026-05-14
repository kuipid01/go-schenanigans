package routes

import (
	"github.com/gofiber/fiber/v3"
	"github.com/kuipdi01/internals/handlers"
	"github.com/kuipdi01/internals/repository"
)

func Setup(app *fiber.App, noteRepo *repository.NoteRepo) {
	api := app.Group("/api")
	api.Get("/healths", handlers.HealthCheck)

	handlers := handlers.NewNoteHandler(noteRepo)
	notesAPI := api.Group("/notes")
	//NOTES ROUTES

	notesAPI.Post("", handlers.AddNote)
	notesAPI.Get("", handlers.GetAllNotes)
	notesAPI.Get("/:id", handlers.GetNoteByID)
	notesAPI.Delete("/:id", handlers.DeleteNoteById)
}
