package handler

import (
	"net/http"

	"github.com/gin-gonic/gin"

	"ai-repo-explainer/internal/model"
	"ai-repo-explainer/internal/service"
)

// AnalyzeHandler handles POST /api/analyze requests.
type AnalyzeHandler struct {
	analyzer *service.Analyzer
}

// NewAnalyzeHandler creates a new AnalyzeHandler.
func NewAnalyzeHandler(analyzer *service.Analyzer) *AnalyzeHandler {
	return &AnalyzeHandler{analyzer: analyzer}
}

// Handle processes the analyze request.
func (h *AnalyzeHandler) Handle(c *gin.Context) {
	var req model.AnalyzeRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, model.ErrorResponse{
			Error:   "invalid request",
			Details: err.Error(),
		})
		return
	}

	// Pass request context only for cancellation signal; Analyzer uses its own timeout.
	result, err := h.analyzer.Analyze(c.Request.Context(), req.RepoURL)
	if err != nil {
		c.JSON(http.StatusInternalServerError, model.ErrorResponse{
			Error:   "analysis failed",
			Details: err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, result)
}
