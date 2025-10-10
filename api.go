package main

import (
	"encoding/json"
	"net/http"
	"sort"
	"strconv"
	"sync"
)

// Score represents a player's score entry
type Score struct {
	Name  string `json:"name"`
	Score int    `json:"score"`
	Time  string `json:"time"`
	Rank  int    `json:"rank,omitempty"`
}

// ScoreboardResponse represents the response for GET /api/scores
type ScoreboardResponse struct {
	Scores           []Score `json:"scores"`
	TotalScores      int     `json:"totalScores"`
	Page             int     `json:"page"`
	TotalPages       int     `json:"totalPages"`
	PlayerRank       int     `json:"playerRank,omitempty"`
	PlayerPercentile float64 `json:"playerPercentile,omitempty"`
}

// Global score storage (in-memory for now)
var (
	scores []Score
	mutex  sync.RWMutex
)

const (
	scoresPerPage = 5
)

// CORS middleware for development
func corsMiddleware(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	// Continue to the actual handler
	http.DefaultServeMux.ServeHTTP(w, r)
}

// handleScores handles both GET and POST requests to /api/scores
func handleScores(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	switch r.Method {
	case "GET":
		handleGetScores(w, r)
	case "POST":
		handlePostScore(w, r)
	default:
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
	}
}

// handleGetScores handles GET requests to retrieve scores
func handleGetScores(w http.ResponseWriter, r *http.Request) {
	mutex.RLock()
	defer mutex.RUnlock()

	// Parse query parameters
	pageStr := r.URL.Query().Get("page")
	page := 1
	if pageStr != "" {
		if p, err := strconv.Atoi(pageStr); err == nil && p > 0 {
			page = p
		}
	}

	playerScoreStr := r.URL.Query().Get("playerScore")
	playerScore := -1
	if playerScoreStr != "" {
		if ps, err := strconv.Atoi(playerScoreStr); err == nil {
			playerScore = ps
		}
	}

	// Create a copy of scores and sort them
	sortedScores := make([]Score, len(scores))
	copy(sortedScores, scores)

	// Sort by score in descending order
	sort.Slice(sortedScores, func(i, j int) bool {
		return sortedScores[i].Score > sortedScores[j].Score
	})

	// Assign ranks
	for i := range sortedScores {
		sortedScores[i].Rank = i + 1
	}

	// Calculate pagination
	totalScores := len(sortedScores)
	totalPages := (totalScores + scoresPerPage - 1) / scoresPerPage
	if totalPages == 0 {
		totalPages = 1
	}

	// Ensure page is within bounds
	if page > totalPages {
		page = totalPages
	}

	// Get scores for current page
	start := (page - 1) * scoresPerPage
	end := start + scoresPerPage
	if end > totalScores {
		end = totalScores
	}

	var pageScores []Score
	if start < totalScores {
		pageScores = sortedScores[start:end]
	}

	// Calculate player rank and percentile if playerScore is provided
	var playerRank int
	var playerPercentile float64
	if playerScore >= 0 {
		playerRank = 1
		for _, score := range sortedScores {
			if score.Score > playerScore {
				playerRank++
			}
		}
		if totalScores > 0 {
			playerPercentile = float64(totalScores-playerRank+1) / float64(totalScores) * 100
		}
	}

	response := ScoreboardResponse{
		Scores:           pageScores,
		TotalScores:      totalScores,
		Page:             page,
		TotalPages:       totalPages,
		PlayerRank:       playerRank,
		PlayerPercentile: playerPercentile,
	}

	json.NewEncoder(w).Encode(response)
}

// handlePostScore handles POST requests to submit new scores
func handlePostScore(w http.ResponseWriter, r *http.Request) {
	var newScore Score
	if err := json.NewDecoder(r.Body).Decode(&newScore); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	// Validate the score data
	if newScore.Name == "" {
		http.Error(w, "Name is required", http.StatusBadRequest)
		return
	}
	if newScore.Score < 0 {
		http.Error(w, "Score must be non-negative", http.StatusBadRequest)
		return
	}
	if newScore.Time == "" {
		http.Error(w, "Time is required", http.StatusBadRequest)
		return
	}

	// Add timestamp for ordering (not exposed in API)
	newScore.Rank = 0 // Will be calculated when retrieved

	mutex.Lock()
	scores = append(scores, newScore)
	mutex.Unlock()

	// Return success response
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]string{"status": "success", "message": "Score submitted successfully"})
}
