import { Scoreboard } from './scoreboard.js';
import { ApiService } from '../systems/api.js';

export class GameOverMenu {
    constructor() {
        this.isVisible = false;
        this.currentOption = 0;
        this.options = [
            { text: "RETRY", action: "retry" },
            { text: "BACK TO MAIN MENU", action: "mainMenu" }
        ];
        
        // Initialize scoreboard components
        this.scoreboard = new Scoreboard();
        this.apiService = new ApiService();
        
        // Constants for repeated values (matching menu.js style)
        this.MENU_DIMENSIONS = { width: '720px', height: '480px' };
        this.BASE_MENU_CLASSES = 'bg-red-800 border-4 border-red-600 p-4 relative flex flex-col transition-all duration-500 ease-in-out';
        this.OPTION_BASE_CLASSES = 'p-3 border-2 transition-all duration-300 ease-in-out font-mono font-bold tracking-wide w-full text-center transform hover:scale-105';
        this.SELECTED_OPTION_CLASSES = 'bg-yellow-600 border-yellow-400 text-white shadow-lg scale-105';
        this.DEFAULT_OPTION_CLASSES = 'bg-red-700 border-red-500 text-red-100 hover:bg-yellow-600 hover:border-yellow-400 hover:text-white';
        this.TEXT_SHADOW = '1px 1px 0px #000';
        this.TITLE_SHADOW = '2px 2px 0px #8B0000, 4px 4px 0px #654321';
    }

    createMenuElement() {
        // Create main menu container
        this.menuElement = document.createElement('div');
        this.menuElement.id = 'game-over-menu';
        this.menuElement.className = 'fixed inset-0 bg-gray-900 bg-opacity-90 flex items-center justify-center z-50 transition-all duration-500 ease-in-out';
        this.menuElement.style.opacity = '0';
        this.menuElement.style.transform = 'scale(0.95)';
        
        // Create menu content
        this.menuContent = document.createElement('div');
        this.menuContent.className = `${this.BASE_MENU_CLASSES} justify-center items-center text-center`;
        this.menuContent.style.imageRendering = 'pixelated';
        this.menuContent.style.width = this.MENU_DIMENSIONS.width;
        this.menuContent.style.height = this.MENU_DIMENSIONS.height;
        this.menuContent.style.opacity = '0';
        this.menuContent.style.transform = 'translateY(20px)';
        
        // Create title
        const title = document.createElement('h1');
        title.className = 'text-6xl font-bold text-red-300 mb-2 tracking-wider text-center w-full transition-all duration-500 ease-out';
        title.style.textShadow = this.TITLE_SHADOW;
        title.style.fontFamily = 'monospace';
        title.textContent = 'GAME OVER';
        title.style.opacity = '0';
        title.style.transform = 'translateY(-30px)';
        
        // Create subtitle
        const subtitle = document.createElement('p');
        subtitle.className = 'text-red-200 text-base mb-4 font-mono text-center w-full transition-all duration-500 ease-out delay-100';
        subtitle.textContent = 'You destroyed the Earth.';
        subtitle.style.opacity = '0';
        subtitle.style.transform = 'translateY(-20px)';
        
        // Create stats container
        this.statsContainer = document.createElement('div');
        this.statsContainer.className = 'space-y-3 w-full max-w-md mb-6 transition-all duration-500 ease-out delay-150';
        this.statsContainer.style.opacity = '0';
        this.statsContainer.style.transform = 'translateY(20px)';
        
        // Create score display
        this.scoreDisplay = document.createElement('div');
        this.scoreDisplay.className = 'text-red-200 text-lg font-mono font-bold';
        this.scoreDisplay.textContent = 'Score: 0';
        
        // Create time display
        this.timeDisplay = document.createElement('div');
        this.timeDisplay.className = 'text-red-200 text-lg font-mono font-bold';
        this.timeDisplay.textContent = 'Time: 00:00';
        
        // Add stats to container
        this.statsContainer.appendChild(this.scoreDisplay);
        this.statsContainer.appendChild(this.timeDisplay);
        
        // Create name input container
        this.nameInputContainer = document.createElement('div');
        this.nameInputContainer.className = 'w-full max-w-md mb-6 transition-all duration-500 ease-out delay-200';
        this.nameInputContainer.style.opacity = '0';
        this.nameInputContainer.style.transform = 'translateY(20px)';
        
        // Create name input label
        const nameLabel = document.createElement('div');
        nameLabel.className = 'text-red-200 text-lg font-mono font-bold mb-2';
        nameLabel.textContent = 'Enter your name:';
        
        // Create input and button container (flex row)
        const inputButtonContainer = document.createElement('div');
        inputButtonContainer.className = 'flex gap-3 items-center w-full';
        
        // Create name input
        this.nameInput = document.createElement('input');
        this.nameInput.type = 'text';
        this.nameInput.placeholder = 'Enter your name...';
        this.nameInput.maxLength = 20;
        this.nameInput.className = 'flex-1 p-3 border-2 border-red-500 bg-red-700 text-white font-mono text-lg text-center transition-all duration-300 ease-in-out focus:outline-none focus:border-yellow-400 focus:bg-red-600';
        this.nameInput.style.textShadow = '1px 1px 0px #000';
        
        // Create submit button for name input
        this.nameSubmitButton = document.createElement('button');
        this.nameSubmitButton.className = 'px-4 py-3 border-2 border-yellow-500 bg-yellow-600 text-white font-mono font-bold text-sm transition-all duration-300 ease-in-out hover:bg-yellow-500 hover:border-yellow-400 transform hover:scale-105 whitespace-nowrap';
        this.nameSubmitButton.style.textShadow = '1px 1px 0px #000';
        this.nameSubmitButton.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        this.nameSubmitButton.textContent = 'SUBMIT';
        
        // Add input and button to flex container
        inputButtonContainer.appendChild(this.nameInput);
        inputButtonContainer.appendChild(this.nameSubmitButton);
        
        // Add label and flex container to main container
        this.nameInputContainer.appendChild(nameLabel);
        this.nameInputContainer.appendChild(inputButtonContainer);
        
        // Create menu options container
        this.optionsContainer = document.createElement('div');
        this.optionsContainer.className = 'space-y-2 w-full max-w-md transition-all duration-500 ease-out delay-250';
        this.optionsContainer.style.opacity = '0';
        this.optionsContainer.style.transform = 'translateY(20px)';
        this.optionsContainer.style.zIndex = '10';
        
        // Create options
        this.optionElements = this.options.map((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = `${this.OPTION_BASE_CLASSES} ${this.DEFAULT_OPTION_CLASSES}`;
            optionElement.style.textShadow = this.TEXT_SHADOW;
            optionElement.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
            optionElement.textContent = option.text;
            optionElement.dataset.index = index;
            optionElement.style.opacity = '0';
            optionElement.style.transform = 'translateY(20px)';
            optionElement.style.transitionDelay = `${300 + (index * 50)}ms`;
            
            // Add click event listener
            optionElement.addEventListener('click', () => {
                this.selectOption(index);
            });
            
            return optionElement;
        });
        
        // Add options to container
        this.optionElements.forEach(element => {
            this.optionsContainer.appendChild(element);
        });
        
        // Assemble menu
        this.menuContent.appendChild(title);
        this.menuContent.appendChild(subtitle);
        this.menuContent.appendChild(this.statsContainer);
        this.menuContent.appendChild(this.nameInputContainer);
        this.menuContent.appendChild(this.optionsContainer);
        this.menuElement.appendChild(this.menuContent);
        
        // Add to DOM
        document.body.appendChild(this.menuElement);
        
        // Setup event listeners
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Handle keyboard navigation
        this.keydownHandler = (e) => {
            if (!this.isVisible) return;
            
            // If name input is focused, only handle Enter and Escape
            if (document.activeElement === this.nameInput) {
                switch(e.code) {
                    case 'Enter':
                        e.preventDefault();
                        this.handleNameSubmit();
                        break;
                    case 'Escape':
                        e.preventDefault();
                        this.nameInput.blur();
                        break;
                }
                return;
            }
            
            switch(e.code) {
                case 'ArrowUp':
                    e.preventDefault();
                    this.navigateUp();
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    this.navigateDown();
                    break;
                case 'Enter':
                    e.preventDefault();
                    this.selectOption(this.currentOption);
                    break;
            }
        };
        
        // Handle name input focus events
        this.nameInput.addEventListener('focus', () => {
            this.nameInput.style.borderColor = '#fbbf24';
            this.nameInput.style.backgroundColor = '#dc2626';
        });
        
        this.nameInput.addEventListener('blur', () => {
            this.nameInput.style.borderColor = '#ef4444';
            this.nameInput.style.backgroundColor = '#b91c1c';
        });
        
        // Handle submit button click
        this.nameSubmitButton.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.handleNameSubmit();
        });
        
        document.addEventListener('keydown', this.keydownHandler);
    }

    navigateUp() {
        this.currentOption = (this.currentOption - 1 + this.options.length) % this.options.length;
    }

    navigateDown() {
        this.currentOption = (this.currentOption + 1) % this.options.length;
    }

    updateOptionDisplay() {
        this.optionElements.forEach((element, index) => {
            const isSelected = index === this.currentOption;
            
            element.style.transition = 'all 0.3s ease-in-out';
            
            if (isSelected) {
                element.className = `${this.OPTION_BASE_CLASSES} ${this.SELECTED_OPTION_CLASSES}`;
                element.style.transform = 'scale(1.05) translateY(-2px)';
            } else {
                element.className = `${this.OPTION_BASE_CLASSES} ${this.DEFAULT_OPTION_CLASSES}`;
                element.style.transform = 'scale(1) translateY(0)';
            }
            element.style.textShadow = this.TEXT_SHADOW;
            element.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        });
    }

    selectOption(index) {
        const option = this.options[index];
        
        switch(option.action) {
            case 'retry':
                this.hide();
                // Trigger retry game event (same as "start new game")
                window.dispatchEvent(new CustomEvent('gameStart', { detail: { newGame: true } }));
                break;
            case 'mainMenu':
                this.hide();
                // Trigger main menu event with reset flag
                window.dispatchEvent(new CustomEvent('showMainMenu', { detail: { resetToMain: true } }));
                break;
        }
    }

    updateStats(score, timeInSeconds) {
        this.currentScore = score;
        this.currentTime = timeInSeconds;
        
        if (this.scoreDisplay) {
            this.scoreDisplay.textContent = `Score: ${score}`;
        }
        
        if (this.timeDisplay) {
            const minutes = Math.floor(timeInSeconds / 60);
            const seconds = timeInSeconds % 60;
            const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            this.timeDisplay.textContent = `Time: ${timeString}`;
        }
    }

    handleNameSubmit() {
        const name = this.nameInput.value.trim();
        
        if (name === '') {
            // Highlight input to show it's required
            this.nameInput.style.borderColor = '#ef4444';
            this.nameInput.style.backgroundColor = '#7f1d1d';
            setTimeout(() => {
                this.nameInput.style.borderColor = '#ef4444';
                this.nameInput.style.backgroundColor = '#b91c1c';
            }, 1000);
            return;
        }
        
        this.submitScoreWithName(name);
    }

    async submitScoreWithName(name) {
        if (name) {
            try {
                await this.apiService.submitScore(name, this.currentScore, this.currentTime);
            } catch (error) {
                console.error('Failed to submit score:', error);
            }
        }
        
        // Add a small delay to ensure database is updated before loading scoreboard
        setTimeout(() => {
            this.hide(); // Hide the game over menu first
            // Set flag to indicate we're coming from game over, should reset to main menu
            this.scoreboard.shouldResetToMain = true;
            this.scoreboard.show(this.currentScore);
        }, 500);
    }


    show(score = 0, timeInSeconds = 0) {
        if (!this.menuElement) {
            this.createMenuElement();
        }
        
        // Update stats before showing
        this.updateStats(score, timeInSeconds);
        
        this.isVisible = true;
        this.menuElement.style.display = 'flex';
        this.currentOption = -1; // No option selected initially
        
        // Reset initial state for smooth animation
        this.menuElement.style.opacity = '0';
        this.menuElement.style.transform = 'scale(0.95)';
        this.menuContent.style.opacity = '0';
        this.menuContent.style.transform = 'translateY(20px)';
        
        // Reset name input
        this.nameInput.value = '';
        
        // Trigger entrance animation
        setTimeout(() => this.animateEntrance(), 50);
        
        // Focus on name input after animation
        setTimeout(() => {
            this.nameInput.focus();
        }, 1000);
    }

    animateEntrance() {
        // Animate menu container
        this.menuElement.style.opacity = '1';
        this.menuElement.style.transform = 'scale(1)';
        
        // Animate menu content
        this.menuContent.style.opacity = '1';
        this.menuContent.style.transform = 'translateY(0)';
        
        // Animate title
        const title = this.menuElement.querySelector('h1');
        if (title) {
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }
        
        // Animate subtitle
        const subtitle = this.menuElement.querySelector('p');
        if (subtitle) {
            subtitle.style.opacity = '1';
            subtitle.style.transform = 'translateY(0)';
        }
        
        // Animate stats container
        this.statsContainer.style.opacity = '1';
        this.statsContainer.style.transform = 'translateY(0)';
        
        // Animate name input container
        this.nameInputContainer.style.opacity = '1';
        this.nameInputContainer.style.transform = 'translateY(0)';
        
        // Animate options container
        this.optionsContainer.style.opacity = '1';
        this.optionsContainer.style.transform = 'translateY(0)';
        
        // Animate individual options
        this.optionElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
        
    }

    hide() {
        if (!this.menuElement) return;
        
        // Smooth exit animation
        this.menuElement.style.opacity = '0';
        this.menuElement.style.transform = 'scale(0.95)';
        this.menuContent.style.opacity = '0';
        this.menuContent.style.transform = 'translateY(20px)';
        
        // Hide after animation completes
        setTimeout(() => {
            this.isVisible = false;
            this.menuElement.style.display = 'none';
        }, 300);
    }
}