package api

import (
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"

	"ai-repo-explainer/internal/handler"
)

// RegisterRoutes wires all HTTP routes.
func RegisterRoutes(r *gin.Engine, analyzeHandler *handler.AnalyzeHandler) {
	// CORS: allow frontend dev server and production origins.
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000", "http://localhost:3001"},
		AllowMethods:     []string{"GET", "POST", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept"},
		AllowCredentials: true,
	}))

	api := r.Group("/api")
	{
		api.POST("/analyze", analyzeHandler.Handle)
		api.GET("/health", func(c *gin.Context) {
			c.JSON(200, gin.H{"status": "ok"})
		})
	}
}
