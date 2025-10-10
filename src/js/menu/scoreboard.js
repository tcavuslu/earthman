import { MENU_CONSTANTS } from './menuConstants.js';

export class Scoreboard {
    constructor() {
        this.isVisible = false;
        this.currentPage = 1;
        this.totalPages = 1;
        this.playerScore = -1;
        this.playerRank = 0;
        this.playerPercentile = 0;
        
        // Use shared constants
        this.constants = MENU_CONSTANTS;
        this.theme = MENU_CONSTANTS.THEMES.SCOREBOARD;
    }

    createScoreboardElement() {
        // Create main scoreboard container
        this.scoreboardElement = document.createElement('div');
        this.scoreboardElement.id = 'scoreboard';
        this.scoreboardElement.className = this.constants.BASE_CLASSES.OVERLAY;
        this.scoreboardElement.style.opacity = '0';
        this.scoreboardElement.style.transform = 'scale(0.95)';
        
        // Create scoreboard content
        this.scoreboardContent = document.createElement('div');
        this.scoreboardContent.className = `${this.theme.MENU_CONTENT} justify-start items-center text-center`;
        this.scoreboardContent.style.imageRendering = 'pixelated';
        this.scoreboardContent.style.width = this.constants.SCOREBOARD_DIMENSIONS.width;
        this.scoreboardContent.style.height = this.constants.SCOREBOARD_DIMENSIONS.height;
        this.scoreboardContent.style.opacity = '0';
        this.scoreboardContent.style.transform = 'translateY(20px)';
        
        // Create title
        const title = document.createElement('h1');
        title.className = 'text-4xl font-bold text-green-300 mb-4 tracking-wider text-center w-full transition-all duration-500 ease-out';
        title.style.textShadow = this.constants.SHADOWS.TITLE_GREEN;
        title.style.fontFamily = 'monospace';
        title.textContent = 'SCOREBOARD';
        title.style.opacity = '0';
        title.style.transform = 'translateY(-30px)';
        
        // Create player stats container
        this.playerStatsContainer = document.createElement('div');
        this.playerStatsContainer.className = 'w-full max-w-2xl mb-4 transition-all duration-500 ease-out delay-100';
        this.playerStatsContainer.style.opacity = '0';
        this.playerStatsContainer.style.transform = 'translateY(20px)';
        
        this.playerStatsDisplay = document.createElement('div');
        this.playerStatsDisplay.className = 'text-green-200 text-lg font-mono font-bold bg-green-700 p-3 border-2 border-green-500 rounded';
        this.playerStatsDisplay.textContent = '';
        
        this.playerStatsContainer.appendChild(this.playerStatsDisplay);
        
        // Create table container
        this.tableContainer = document.createElement('div');
        this.tableContainer.className = 'w-full max-w-2xl mb-4 transition-all duration-500 ease-out delay-150';
        this.tableContainer.style.opacity = '0';
        this.tableContainer.style.transform = 'translateY(20px)';
        
        // Create table
        this.table = document.createElement('table');
        this.table.className = this.theme.TABLE;
        
        // Create table header
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        
        const rankHeader = document.createElement('th');
        rankHeader.className = this.theme.HEADER;
        rankHeader.textContent = 'Rank';
        
        const nameHeader = document.createElement('th');
        nameHeader.className = this.theme.HEADER;
        nameHeader.textContent = 'Name';
        
        const scoreHeader = document.createElement('th');
        scoreHeader.className = this.theme.HEADER;
        scoreHeader.textContent = 'Score';
        
        const timeHeader = document.createElement('th');
        timeHeader.className = this.theme.HEADER;
        timeHeader.textContent = 'Time';
        
        headerRow.appendChild(rankHeader);
        headerRow.appendChild(nameHeader);
        headerRow.appendChild(scoreHeader);
        headerRow.appendChild(timeHeader);
        thead.appendChild(headerRow);
        this.table.appendChild(thead);
        
        // Create table body
        this.tbody = document.createElement('tbody');
        this.table.appendChild(this.tbody);
        
        this.tableContainer.appendChild(this.table);
        
        // Create pagination container
        this.paginationContainer = document.createElement('div');
        this.paginationContainer.className = 'flex items-center justify-between w-full max-w-2xl mb-4 transition-all duration-500 ease-out delay-200';
        this.paginationContainer.style.opacity = '0';
        this.paginationContainer.style.transform = 'translateY(20px)';
        
        // Create previous button
        this.prevButton = document.createElement('button');
        this.prevButton.className = `${this.constants.BUTTON_CLASSES.BASE} ${this.theme.NAV_BUTTON}`;
        this.prevButton.style.textShadow = this.constants.SHADOWS.TEXT;
        this.prevButton.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        this.prevButton.textContent = '← Previous';
        
        // Create page info
        this.pageInfo = document.createElement('div');
        this.pageInfo.className = 'text-green-200 font-mono font-bold text-lg';
        this.pageInfo.style.textShadow = this.constants.SHADOWS.TEXT;
        
        // Create next button
        this.nextButton = document.createElement('button');
        this.nextButton.className = `${this.constants.BUTTON_CLASSES.BASE} ${this.theme.NAV_BUTTON}`;
        this.nextButton.style.textShadow = this.constants.SHADOWS.TEXT;
        this.nextButton.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        this.nextButton.textContent = 'Next →';
        
        this.paginationContainer.appendChild(this.prevButton);
        this.paginationContainer.appendChild(this.pageInfo);
        this.paginationContainer.appendChild(this.nextButton);
        
        // Create close button
        this.closeButton = document.createElement('button');
        this.closeButton.className = `${this.constants.BUTTON_CLASSES.BASE} ${this.theme.CLOSE_BUTTON} w-full max-w-md transition-all duration-500 ease-out delay-250`;
        this.closeButton.style.textShadow = this.constants.SHADOWS.TEXT;
        this.closeButton.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        this.closeButton.textContent = 'CLOSE';
        this.closeButton.style.opacity = '0';
        this.closeButton.style.transform = 'translateY(20px)';
        
        // Assemble scoreboard
        this.scoreboardContent.appendChild(title);
        this.scoreboardContent.appendChild(this.playerStatsContainer);
        this.scoreboardContent.appendChild(this.tableContainer);
        this.scoreboardContent.appendChild(this.paginationContainer);
        this.scoreboardContent.appendChild(this.closeButton);
        this.scoreboardElement.appendChild(this.scoreboardContent);
        
        // Add to DOM
        document.body.appendChild(this.scoreboardElement);
        
        // Setup event listeners
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Handle keyboard navigation
        this.keydownHandler = (e) => {
            if (!this.isVisible) return;
            
            switch(e.code) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.goToPreviousPage();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.goToNextPage();
                    break;
                case 'Escape':
                    e.preventDefault();
                    this.hide();
                    if (this.shouldResetToMain) {
                        window.dispatchEvent(new CustomEvent('showMainMenu', { 
                            detail: { resetToMain: true } 
                        }));
                        this.shouldResetToMain = false; 
                    } else {
                      
                        window.dispatchEvent(new CustomEvent('scoreboardClosed'));
                    }
                    break;
            }
        };
        
        // Handle button clicks
        this.prevButton.addEventListener('click', () => {
            this.goToPreviousPage();
        });
        
        this.nextButton.addEventListener('click', () => {
            this.goToNextPage();
        });
        
        this.closeButton.addEventListener('click', () => {
            if (this.shouldResetToMain) {
                // Coming from game over/win - reset to main menu
                window.dispatchEvent(new CustomEvent('showMainMenu', { 
                    detail: { resetToMain: true } 
                }));
                this.shouldResetToMain = false; // Reset flag
            } else {
                // Normal scoreboard close - return to previous menu state
                window.dispatchEvent(new CustomEvent('scoreboardClosed'));
            }
            this.hide();
        });
        
        document.addEventListener('keydown', this.keydownHandler);
    }

    async loadScores(page = 1, playerScore = -1) {
        try {
            const url = new URL('/api/scores', window.location.origin);
            url.searchParams.set('page', page.toString());
            if (playerScore >= 0) {
                url.searchParams.set('playerScore', playerScore.toString());
            }
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            this.updateScoreboard(data);
            if (!data){
                console.error("No score recorded yet. Play now to record your score")
                
            }
            
        } catch (error) {
            console.error('Error loading scores:', error);
            this.showError("No Score Recorded");
        }
    }

    updateScoreboard(data) {
        this.currentPage = data.page;
        this.totalPages = data.totalPages;
        this.playerRank = data.playerRank || 0;
        this.playerPercentile = data.playerPercentile || 0;
        
        // Update player stats
        if (this.playerScore >= 0 && this.playerRank > 0) {
            const rankText = this.getRankText(this.playerRank);
            const percentileText = this.playerPercentile > 0 ? ` (Top ${this.playerPercentile.toFixed(1)}%)` : '';
            this.playerStatsDisplay.textContent = `Congrats! You are on the ${rankText} position${percentileText}.`;
        } else {
            this.playerStatsDisplay.textContent = '';
        }
        
        // Update table
        this.tbody.innerHTML = '';
        data.scores.forEach(score => {
            const row = document.createElement('tr');
            
            const rankCell = document.createElement('td');
            rankCell.className = `${this.theme.CELL} ${this.theme.RANK}`;
            rankCell.textContent = this.getRankText(score.rank);
            
            const nameCell = document.createElement('td');
            nameCell.className = this.theme.CELL;
            nameCell.textContent = score.name;
            
            const scoreCell = document.createElement('td');
            scoreCell.className = this.theme.CELL;
            scoreCell.textContent = score.score.toLocaleString();
            
            const timeCell = document.createElement('td');
            timeCell.className = this.theme.CELL;
            timeCell.textContent = score.time;
            
            row.appendChild(rankCell);
            row.appendChild(nameCell);
            row.appendChild(scoreCell);
            row.appendChild(timeCell);
            this.tbody.appendChild(row);
        });
        
        // Update pagination
        this.updatePagination();
    }

    getRankText(rank) {
        if (rank === 1) return '1st';
        if (rank === 2) return '2nd';
        if (rank === 3) return '3rd';
        return `${rank}th`;
    }

    updatePagination() {
        this.pageInfo.textContent = `Page ${this.currentPage}/${this.totalPages}`;
        
        this.prevButton.disabled = this.currentPage <= 1;
        this.nextButton.disabled = this.currentPage >= this.totalPages;
        
        if (this.prevButton.disabled) {
            this.prevButton.style.opacity = '0.5';
            this.prevButton.style.cursor = 'not-allowed';
        } else {
            this.prevButton.style.opacity = '1';
            this.prevButton.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        }
        
        if (this.nextButton.disabled) {
            this.nextButton.style.opacity = '0.5';
            this.nextButton.style.cursor = 'not-allowed';
        } else {
            this.nextButton.style.opacity = '1';
            this.nextButton.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        }
    }

    goToPreviousPage() {
        if (this.currentPage > 1) {
            this.loadScores(this.currentPage - 1, this.playerScore);
        }
    }

    goToNextPage() {
        if (this.currentPage < this.totalPages) {
            this.loadScores(this.currentPage + 1, this.playerScore);
        }
    }

    showError(message) {
        this.tbody.innerHTML = `<tr><td colspan="4" class="${this.CELL_CLASSES} text-red-300">${message}</td></tr>`;
    }

    show(playerScore = -1) {
        if (!this.scoreboardElement) {
            this.createScoreboardElement();
        }
        
        this.playerScore = playerScore;
        this.isVisible = true;
        this.scoreboardElement.style.display = 'flex';
        this.currentPage = 1;
        
        // Reset initial state for smooth animation
        this.scoreboardElement.style.opacity = '0';
        this.scoreboardElement.style.transform = 'scale(0.95)';
        this.scoreboardContent.style.opacity = '0';
        this.scoreboardContent.style.transform = 'translateY(20px)';
        
        // Trigger entrance animation
        setTimeout(() => this.animateEntrance(), 50);
        
        // Load scores
        this.loadScores(1, playerScore);
    }

    animateEntrance() {
        // Animate scoreboard container
        this.scoreboardElement.style.opacity = '1';
        this.scoreboardElement.style.transform = 'scale(1)';
        
        // Animate scoreboard content
        this.scoreboardContent.style.opacity = '1';
        this.scoreboardContent.style.transform = 'translateY(0)';
        
        // Animate title
        const title = this.scoreboardElement.querySelector('h1');
        if (title) {
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }
        
        // Animate player stats container
        this.playerStatsContainer.style.opacity = '1';
        this.playerStatsContainer.style.transform = 'translateY(0)';
        
        // Animate table container
        this.tableContainer.style.opacity = '1';
        this.tableContainer.style.transform = 'translateY(0)';
        
        // Animate pagination container
        this.paginationContainer.style.opacity = '1';
        this.paginationContainer.style.transform = 'translateY(0)';
        
        // Animate close button
        this.closeButton.style.opacity = '1';
        this.closeButton.style.transform = 'translateY(0)';
    }

    hide() {
        if (!this.scoreboardElement) return;
        
        // Smooth exit animation
        this.scoreboardElement.style.opacity = '0';
        this.scoreboardElement.style.transform = 'scale(0.95)';
        this.scoreboardContent.style.opacity = '0';
        this.scoreboardContent.style.transform = 'translateY(20px)';
        
        // Hide after animation completes
        setTimeout(() => {
            this.isVisible = false;
            this.scoreboardElement.style.display = 'none';
        }, 300);
    }
}