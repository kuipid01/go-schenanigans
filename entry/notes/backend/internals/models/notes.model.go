package models

import "time"

type Note struct {
	ID          uint       `json:"id" gorm:"primaryKey;autoIncrement;not null"`
	Title       string     `json:"title"`
	Content     string     `json:"content"`
	Completed   bool       `json:"completed"`
	CompletedAt *time.Time `json:"completed_at"`
	FileSrc     *string    `json:"file"`
	FileType    string     `json:"file_type"`
}
