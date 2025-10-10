import { MENU_CONSTANTS } from './menuConstants.js';
import { Scoreboard } from './scoreboard.js';
import { ApiService } from '../systems/api.js';

export class BaseMenu {
    constructor(theme = 'MAIN') {
        this.isVisible = false;
        this.currentOption = -1; // -1 means no selection by default
        this.theme = MENU_CONSTANTS.THEMES[theme];
        this.constants = MENU_CONSTANTS;
        
        // Shared components
        this.scoreboard = null; // Will be injected
        this.apiService = new ApiService();
    }
    
    // Shared method for creating name input elements
    createNameInputElements() {
        // Name input container
        const nameInputContainer = document.createElement('div');
        nameInputContainer.className = 'space-y-2 w-full max-w-md mb-4 transition-all duration-500 ease-out delay-300';
        nameInputContainer.style.opacity = '0';
        nameInputContainer.style.transform = 'translateY(20px)';
        
        // Name input label
        const nameLabel = document.createElement('label');
        nameLabel.className = 'block text-yellow-300 text-sm font-mono font-bold mb-1';
        nameLabel.textContent = 'ENTER YOUR NAME:';
        nameLabel.style.textShadow = this.constants.SHADOWS.TEXT;
        
        // Input and button container
        const inputButtonContainer = document.createElement('div');
        inputButtonContainer.className = 'flex gap-2 items-center w-full';
        
        // Name input field
        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.maxLength = 20;
        nameInput.placeholder = 'Your name...';
        nameInput.className = 'flex-1 px-3 py-2 bg-green-800 border-2 border-green-600 text-green-100 font-mono text-sm focus:outline-none focus:border-green-400 focus:bg-green-700 transition-all duration-300';
        nameInput.style.height = '40px';
        
        // Submit button
        const nameSubmitButton = document.createElement('button');
        nameSubmitButton.className = 'px-4 py-2 bg-yellow-600 border-2 border-yellow-400 text-white font-mono font-bold text-sm hover:bg-yellow-500 hover:border-yellow-300 transition-all duration-300 ease-in-out transform hover:scale-105 whitespace-nowrap';
        nameSubmitButton.style.height = '40px';
        nameSubmitButton.textContent = 'SUBMIT';
        nameSubmitButton.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        
        // Assemble structure
        inputButtonContainer.appendChild(nameInput);
        inputButtonContainer.appendChild(nameSubmitButton);
        nameInputContainer.appendChild(nameLabel);
        nameInputContainer.appendChild(inputButtonContainer);
        
        return {
            container: nameInputContainer,
            input: nameInput,
            submitButton: nameSubmitButton
        };
    }
    
    // Shared name input validation and submission logic
    handleNameSubmit(nameInput, currentScore, currentTime) {
        const name = nameInput.value.trim();
        
        if (name === '') {
            // Highlight input to show it's required
            nameInput.style.borderColor = '#ef4444';
            nameInput.style.backgroundColor = '#7f1d1d';
            setTimeout(() => {
                nameInput.style.borderColor = '#22c55e';
                nameInput.style.backgroundColor = '#15803d';
            }, 1000);
            return;
        }
        
        this.submitScoreWithName(name, currentScore, currentTime);
    }
    
    // Shared score submission logic
    async submitScoreWithName(name, score, time) {
        try {
            await this.apiService.submitScore(name, score, time);
            
            // Hide current menu and show scoreboard after brief delay
            this.hide();
            setTimeout(() => {
                if (this.scoreboard) {
                    this.scoreboard.show(score);
                }
            }, 500);
            
        } catch (error) {
            console.error('Failed to submit score:', error);
            // Could add user-visible error handling here
        }
    }
    
    // Shared method for creating menu option elements
    createOptionElement(option, index, isSelected = false) {
        const optionElement = document.createElement('div');
        const selectedClasses = isSelected ? this.theme.OPTION_SELECTED : this.theme.OPTION_DEFAULT;
        
        optionElement.className = `${this.constants.BASE_CLASSES.OPTION} ${selectedClasses}`;
        optionElement.style.textShadow = this.constants.SHADOWS.TEXT;
        optionElement.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        optionElement.textContent = option.text;
        optionElement.dataset.index = index;
        optionElement.style.opacity = '0';
        optionElement.style.transform = 'translateY(20px)';
        optionElement.style.transitionDelay = `${this.constants.ANIMATIONS.OPTION_DELAY_BASE + (index * this.constants.ANIMATIONS.OPTION_DELAY_INCREMENT)}ms`;
        
        return optionElement;
    }
    
    // Shared method for updating stats display
    updateStatsDisplay(scoreElement, timeElement, score, timeInSeconds) {
        if (scoreElement) {
            scoreElement.textContent = score.toString();
        }
        
        if (timeElement) {
            const minutes = Math.floor(timeInSeconds / 60);
            const seconds = timeInSeconds % 60;
            const timeString = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
            timeElement.textContent = `Time: ${timeString}`;
        }
    }
    
    // Shared method for setting up name input event listeners
    setupNameInputListeners(nameInput, submitButton, handleSubmitCallback) {
        // Focus styling
        nameInput.addEventListener('focus', () => {
            nameInput.style.borderColor = '#22c55e';
            nameInput.style.backgroundColor = '#15803d';
        });
        
        nameInput.addEventListener('blur', () => {
            nameInput.style.borderColor = '#16a34a';
            nameInput.style.backgroundColor = '#15803d';
        });
        
        // Enter key submission
        nameInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSubmitCallback();
            } else if (e.key === 'Escape') {
                nameInput.blur();
            }
        });
        
        // Submit button click
        submitButton.addEventListener('click', handleSubmitCallback);
    }
    
    // Method to inject shared scoreboard instance
    setScoreboard(scoreboard) {
        this.scoreboard = scoreboard;
    }
    
    // Basic show/hide methods (can be overridden)
    show() {
        this.isVisible = true;
        if (this.menuElement) {
            this.menuElement.style.display = 'flex';
        }
    }
    
    hide() {
        this.isVisible = false;
        if (this.menuElement) {
            this.menuElement.style.display = 'none';
        }
    }
}
