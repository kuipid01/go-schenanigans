package models

import (
	"time"
)

type Note struct {
	ID        uint   `gorm:"primaryKey;autoIncrement;not null"`
	Title     string `json:"title"`
	Content   string `json:"content"`
	Completed bool   `json:"completed"`
	// Note: Changed bool to *time.Time to reflect a timestamp, or keep as bool if intentional
	CompletedAt *time.Time `json:"completed_at"`
	FileSrc     *string    `json:"file"`
	FileType    string     `json:"file_type"`
}
