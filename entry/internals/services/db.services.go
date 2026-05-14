package services

import (
	"log"
	"os"

	"github.com/joho/godotenv"
	"github.com/kuipdi01/internals/models"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

func InitDb() (error, *gorm.DB) {
	_ = godotenv.Load()

	dbURL := os.Getenv("DATABASE_URL")
	if dbURL == "" {
		log.Fatal("DATABASE_URL is required")
	}

	db, err := gorm.Open(postgres.Open(dbURL), &gorm.Config{})
	if err != nil {
		return err, nil
	}

	// db.Migrator().DropTable(&models.Note{})
	db.AutoMigrate(&models.Note{})
	return nil, db
}
