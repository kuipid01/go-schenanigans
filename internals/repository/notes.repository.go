package repository

import (
	"github.com/kuipdi01/internals/models"
	"gorm.io/gorm"
)

type NoteRepo struct {
	db *gorm.DB
}

func NewNoteRepository(db *gorm.DB) *NoteRepo {
	return &NoteRepo{
		db,
	}
}

func (repo *NoteRepo) AddNote(note *models.Note) error {

	return repo.db.Create(note).Error

}
func (repo *NoteRepo) GetAllNotes() (error, []models.Note) {
	var notes []models.Note
	return repo.db.Find(&notes).Error, notes

}
func (repo *NoteRepo) DeleteNote(id uint) error {
	var note models.Note
	return repo.db.Delete(&note, id).Error

}
func (repo *NoteRepo) GetNote(id uint) (error, models.Note) {
	var note models.Note
	return repo.db.First(&note, id).Error, note

}
