package handlers

import (
	"database/sql"
	"net/http"
	"strconv"
	"strings"

	"discover-cambodia-backend/models"

	"github.com/gin-gonic/gin"
)

type AttractionHandler struct {
	db *sql.DB
}

func NewAttractionHandler(db *sql.DB) *AttractionHandler {
	return &AttractionHandler{db: db}
}

func (h *AttractionHandler) GetAttractions(c *gin.Context) {
	query := `SELECT id, name, location, description, image_url, rating, category, created_at, updated_at FROM attractions ORDER BY rating DESC`
	rows, err := h.db.Query(query)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch attractions"})
		return
	}
	defer rows.Close()

	var attractions []models.Attraction
	for rows.Next() {
		var attraction models.Attraction
		err := rows.Scan(&attraction.ID, &attraction.Name, &attraction.Location, 
			&attraction.Description, &attraction.ImageURL, &attraction.Rating, 
			&attraction.Category, &attraction.CreatedAt, &attraction.UpdatedAt)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to scan attraction"})
			return
		}
		attractions = append(attractions, attraction)
	}

	c.JSON(http.StatusOK, gin.H{"attractions": attractions})
}

func (h *AttractionHandler) GetAttraction(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid attraction ID"})
		return
	}

	query := `SELECT id, name, location, description, image_url, rating, category, created_at, updated_at FROM attractions WHERE id = ?`
	var attraction models.Attraction
	err = h.db.QueryRow(query, id).Scan(&attraction.ID, &attraction.Name, &attraction.Location, 
		&attraction.Description, &attraction.ImageURL, &attraction.Rating, 
		&attraction.Category, &attraction.CreatedAt, &attraction.UpdatedAt)
	
	if err == sql.ErrNoRows {
		c.JSON(http.StatusNotFound, gin.H{"error": "Attraction not found"})
		return
	}
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch attraction"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"attraction": attraction})
}

func (h *AttractionHandler) CreateAttraction(c *gin.Context) {
	var req models.CreateAttractionRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	query := `INSERT INTO attractions (name, location, description, image_url, rating, category) VALUES (?, ?, ?, ?, ?, ?)`
	result, err := h.db.Exec(query, req.Name, req.Location, req.Description, req.ImageURL, req.Rating, req.Category)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create attraction"})
		return
	}

	id, err := result.LastInsertId()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to get attraction ID"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Attraction created successfully", "id": id})
}

func (h *AttractionHandler) UpdateAttraction(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid attraction ID"})
		return
	}

	var req models.UpdateAttractionRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Build dynamic update query
	var updates []string
	var args []interface{}

	if req.Name != nil {
		updates = append(updates, "name = ?")
		args = append(args, *req.Name)
	}
	if req.Location != nil {
		updates = append(updates, "location = ?")
		args = append(args, *req.Location)
	}
	if req.Description != nil {
		updates = append(updates, "description = ?")
		args = append(args, *req.Description)
	}
	if req.ImageURL != nil {
		updates = append(updates, "image_url = ?")
		args = append(args, *req.ImageURL)
	}
	if req.Rating != nil {
		updates = append(updates, "rating = ?")
		args = append(args, *req.Rating)
	}
	if req.Category != nil {
		updates = append(updates, "category = ?")
		args = append(args, *req.Category)
	}

	if len(updates) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "No fields to update"})
		return
	}

	query := "UPDATE attractions SET " + strings.Join(updates, ", ") + " WHERE id = ?"
	args = append(args, id)

	_, err = h.db.Exec(query, args...)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update attraction"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Attraction updated successfully"})
}

func (h *AttractionHandler) DeleteAttraction(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid attraction ID"})
		return
	}

	query := `DELETE FROM attractions WHERE id = ?`
	result, err := h.db.Exec(query, id)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete attraction"})
		return
	}

	rowsAffected, err := result.RowsAffected()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to check deletion result"})
		return
	}

	if rowsAffected == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Attraction not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Attraction deleted successfully"})
}

func (h *AttractionHandler) GetAttractionsByCategory(c *gin.Context) {
	category := c.Param("category")
	
	query := `SELECT id, name, location, description, image_url, rating, category, created_at, updated_at FROM attractions WHERE category = ? ORDER BY rating DESC`
	rows, err := h.db.Query(query, category)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch attractions"})
		return
	}
	defer rows.Close()

	var attractions []models.Attraction
	for rows.Next() {
		var attraction models.Attraction
		err := rows.Scan(&attraction.ID, &attraction.Name, &attraction.Location, 
			&attraction.Description, &attraction.ImageURL, &attraction.Rating, 
			&attraction.Category, &attraction.CreatedAt, &attraction.UpdatedAt)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to scan attraction"})
			return
		}
		attractions = append(attractions, attraction)
	}

	c.JSON(http.StatusOK, gin.H{"attractions": attractions})
}

func (h *AttractionHandler) SearchAttractions(c *gin.Context) {
	searchTerm := c.Query("q")
	if searchTerm == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Search term is required"})
		return
	}

	query := `SELECT id, name, location, description, image_url, rating, category, created_at, updated_at FROM attractions 
			  WHERE name LIKE ? OR location LIKE ? OR description LIKE ? ORDER BY rating DESC`
	searchPattern := "%" + searchTerm + "%"
	rows, err := h.db.Query(query, searchPattern, searchPattern, searchPattern)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to search attractions"})
		return
	}
	defer rows.Close()

	var attractions []models.Attraction
	for rows.Next() {
		var attraction models.Attraction
		err := rows.Scan(&attraction.ID, &attraction.Name, &attraction.Location, 
			&attraction.Description, &attraction.ImageURL, &attraction.Rating, 
			&attraction.Category, &attraction.CreatedAt, &attraction.UpdatedAt)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to scan attraction"})
			return
		}
		attractions = append(attractions, attraction)
	}

	c.JSON(http.StatusOK, gin.H{"attractions": attractions})
}
