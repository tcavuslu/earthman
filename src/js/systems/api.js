export class ApiService {
    constructor() {
        this.baseUrl = window.location.origin;
    }

    async submitScore(name, score, timeInSeconds) {
        try {
            const minutes = Math.floor(timeInSeconds / 60);
            const seconds = timeInSeconds % 60;
            const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            const scoreData = {
                name: name,
                score: score,
                time: timeString
            };

            const response = await fetch(`${this.baseUrl}/api/scores`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(scoreData)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Error submitting score:', error);
            throw error;
        }
    }

    async getScores(page = 1, playerScore = -1) {
        try {
            const url = new URL(`${this.baseUrl}/api/scores`);
            url.searchParams.set('page', page.toString());
            if (playerScore >= 0) {
                url.searchParams.set('playerScore', playerScore.toString());
            }

            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching scores:', error);
            throw error;
        }
    }
}
