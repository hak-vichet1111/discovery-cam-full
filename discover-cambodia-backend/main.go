package main

import (
	"log"
	"os"

	"discover-cambodia-backend/database"
	"discover-cambodia-backend/handlers"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	// Load environment variables
	if err := godotenv.Load("config.env"); err != nil {
		log.Println("No config.env file found, using system environment variables")
	}

	// Initialize database
	db, err := database.InitDB()
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}
	defer db.Close()

	// Create tables if they don't exist
	if err := database.CreateTables(db); err != nil {
		log.Fatal("Failed to create tables:", err)
	}

	// Initialize Gin router
	r := gin.Default()

	// Configure CORS
	config := cors.DefaultConfig()
	config.AllowOrigins = []string{"http://localhost:5173", "http://localhost:3000"}
	config.AllowMethods = []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"}
	config.AllowHeaders = []string{"Origin", "Content-Type", "Accept", "Authorization"}
	r.Use(cors.New(config))

	// Initialize handlers
	attractionHandler := handlers.NewAttractionHandler(db)

	// API routes
	api := r.Group("/api")
	{
		api.GET("/attractions", attractionHandler.GetAttractions)
		api.GET("/attractions/:id", attractionHandler.GetAttraction)
		api.POST("/attractions", attractionHandler.CreateAttraction)
		api.PUT("/attractions/:id", attractionHandler.UpdateAttraction)
		api.DELETE("/attractions/:id", attractionHandler.DeleteAttraction)
		api.GET("/attractions/category/:category", attractionHandler.GetAttractionsByCategory)
		api.GET("/attractions/search", attractionHandler.SearchAttractions)
	}

	// Health check
	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok", "message": "Discover Cambodia API is running"})
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	if err := r.Run(":" + port); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
