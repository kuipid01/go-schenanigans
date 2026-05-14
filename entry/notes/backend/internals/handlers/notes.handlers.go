package handlers

import (
	"encoding/json"
	"fmt"
	"strconv"

	"github.com/gofiber/fiber/v3"
	"github.com/kuipdi01/internals/models"
	"github.com/kuipdi01/internals/repository"
)

type NoteHandler struct {
	Repo repository.NoteRepo
}

type createNoteRequest struct {
	Title       string  `json:"title"`
	Content     string  `json:"content"`
	Completed   bool    `json:"completed"`
	CompletedAt bool    `json:"completed_at"`
	FileSrc     *string `json:"file"`
	FileType    string  `json:"file_type"`
}

func NewNoteHandler(repo *repository.NoteRepo) *NoteHandler {
	return &NoteHandler{
		*repo,
	}
}
func (handler *NoteHandler) AddNote(c fiber.Ctx) error {
	var payload createNoteRequest
	body := c.Body()
	err := json.Unmarshal(body, &payload)
	if err != nil {
		return c.JSON(fiber.Map{
			"success": false,
			"message": err.Error(),
		})
	}
	note := models.Note{
		Title:     payload.Title,
		Content:   payload.Content,
		Completed: payload.Completed,
		FileSrc:   payload.FileSrc,
		FileType:  payload.FileType,
	}
	err = handler.Repo.AddNote(&note)
	if err != nil {
		return c.JSON(fiber.Map{
			"success": false,
			"message": err.Error(),
		})
	}
	return c.JSON(fiber.Map{
		"success": true,
		"note":    nil,
	})

}

func (h *NoteHandler) GetAllNotes(ctx fiber.Ctx) error {
	err, notes := h.Repo.GetAllNotes()
	if err != nil {
		return ctx.JSON(fiber.Map{
			"success": false,
			"message": "We could not get all notes",
			"error":   err,
		})
	}
	return ctx.JSON(fiber.Map{
		"success": true,
		"note":    notes,
	})
}
func (h *NoteHandler) DeleteNoteById(ctx fiber.Ctx) error {
	id := ctx.Params("id")
	val64, err := strconv.ParseUint(id, 10, 64)
	if err != nil {
		fmt.Println("Error:", err)
		return err
	}
	finalVal := uint(val64)
	err = h.Repo.DeleteNote(finalVal)
	if err != nil {
		return ctx.JSON(fiber.Map{
			"success": false,
			"message": "We could not delete this note",
			"error":   err,
		})
	}
	return ctx.JSON(fiber.Map{
		"success": true,
		"note":    "Note deleted ",
	})
}
func (h *NoteHandler) GetNoteByID(ctx fiber.Ctx) error {
	id := ctx.Params("id")
	val64, err := strconv.ParseUint(id, 10, 64)
	if err != nil {
		fmt.Println("Error:", err)
		return err
	}
	finalVal := uint(val64)
	err, note := h.Repo.GetNote(finalVal)
	if err != nil {
		return ctx.JSON(fiber.Map{
			"success": false,
			"message": "We could not get this note",
			"error":   err,
		})
	}
	return ctx.JSON(fiber.Map{
		"success": true,
		"note":    note,
	})
}
