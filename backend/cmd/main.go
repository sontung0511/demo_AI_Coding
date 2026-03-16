package main

import (
	"log"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"

	"ai-repo-explainer/internal/api"
	"ai-repo-explainer/internal/config"
	"ai-repo-explainer/internal/handler"
	"ai-repo-explainer/internal/service"
)

func main() {
	cfg := config.Load()

	if cfg.OpenAIAPIKey == "" {
		log.Fatal("OPENAI_API_KEY is required. Copy .env.example to .env and set your key.")
	}

	gin.SetMode(cfg.GinMode)

	r := gin.Default()

	analyzer := service.NewAnalyzer(cfg.OpenAIAPIKey)
	analyzeHandler := handler.NewAnalyzeHandler(analyzer)

	api.RegisterRoutes(r, analyzeHandler)

	addr := ":" + cfg.Port
	log.Printf("Server starting on %s", addr)

	// Use a custom http.Server so ReadTimeout / WriteTimeout don't kill
	// long-running clone + LLM requests (can take 60-120 s on large repos).
	srv := &http.Server{
		Addr:         addr,
		Handler:      r,
		ReadTimeout:  5 * time.Minute,
		WriteTimeout: 5 * time.Minute,
		IdleTimeout:  60 * time.Second,
	}
	if err := srv.ListenAndServe(); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
