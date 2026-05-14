package main

import (
	"log"
	"os"

	"github.com/gofiber/fiber/v3"
	"github.com/gofiber/fiber/v3/middleware/cors"
	"github.com/kuipdi01/internals/repository"
	"github.com/kuipdi01/internals/routes"
	"github.com/kuipdi01/internals/services"
)

func main() {
	app := fiber.New(fiber.Config{
		CaseSensitive: true,
		StrictRouting: true,
		ServerHeader:  "Fiber",
		AppName:       "Kuipid Tuts AWS v1.0.1",
	})
	app.Use(cors.New())

	err, db := services.InitDb()
	if err != nil {
		log.Fatal("we couldnmt intialize database")
	}
	noterepo := repository.NewNoteRepository(db)
	routes.Setup(app, noterepo)

	port := os.Getenv("PORT")
	if port == "" {
		port = "1000"
	}

	log.Fatal(app.Listen(":" + port))
}
