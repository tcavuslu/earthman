package main

import (
	"log"
	"net/http"
)

func main() {
	// Serve static files
	fs := http.FileServer(http.Dir("."))
	http.Handle("/", fs)

	// API endpoints
	http.HandleFunc("/api/scores", handleScores)

	// Enable CORS for development
	http.HandleFunc("/api/", corsMiddleware)

	log.Println("Server starting on http://localhost:8080")
	log.Println("Serving files from current directory")
	log.Println("Scoreboard API available at /api/scores")

	if err := http.ListenAndServe(":8080", nil); err != nil {
		log.Fatal("Server failed to start:", err)
	}
}
