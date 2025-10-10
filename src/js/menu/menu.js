import { Scoreboard } from './scoreboard.js';
import { MENU_CONSTANTS } from './menuConstants.js';

export class Menu {
    constructor() {
        this.isVisible = true;
        this.currentOption = 0;
        this.options = [
            { text: "START GAME", action: "start" },
            { text: "SCOREBOARD", action: "scoreboard" },
            { text: "INSTRUCTIONS", action: "instructions" },
            { text: "SETTINGS", action: "settings" }
        ];
        this.menuState = "main"; // main, instructions, settings
        this.gameStarted = false; // Track if game has been started before
        
        // Initialize scoreboard
        this.scoreboard = new Scoreboard();
        
        // Listen for scoreboard close event
        window.addEventListener('scoreboardClosed', () => {
            this.showMainMenuState();
        });
        
        // Use shared constants
        this.constants = MENU_CONSTANTS;
        this.theme = MENU_CONSTANTS.THEMES.MAIN;
        
        this.MENU_DIMENSIONS = this.constants.DIMENSIONS;
        this.BASE_MENU_CLASSES = this.theme.MENU_CONTENT;
        this.OPTION_BASE_CLASSES = this.constants.BASE_CLASSES.OPTION;
        this.SELECTED_OPTION_CLASSES = this.theme.OPTION_SELECTED;
        this.DEFAULT_OPTION_CLASSES = this.theme.OPTION_DEFAULT;
        this.TEXT_SHADOW = this.constants.SHADOWS.TEXT;
        this.TITLE_SHADOW = this.constants.SHADOWS.TITLE_BROWN;
        
        this.setupMenu();
    }

    setupMenu() {
        this.createMenuElement();
        this.setupEventListeners();
    }

    createMenuElement() {
        // Create main menu container with pixel art background
        this.menuElement = document.createElement('div');
        this.menuElement.id = 'game-menu';
        this.menuElement.className = 'fixed inset-0 bg-gray-900 bg-opacity-90 flex items-center justify-center z-50 transition-all duration-500 ease-in-out';
        this.menuElement.style.opacity = '0';
        this.menuElement.style.transform = 'scale(0.95)';
        
        // Create menu content with pixel art styling
        this.menuContent = document.createElement('div');
        this.menuContent.className = `${this.BASE_MENU_CLASSES} justify-center items-center text-center`;
        this.menuContent.style.imageRendering = 'pixelated';
        this.menuContent.style.width = this.MENU_DIMENSIONS.width;
        this.menuContent.style.height = this.MENU_DIMENSIONS.height;
        this.menuContent.style.opacity = '0';
        this.menuContent.style.transform = 'translateY(20px)';
        
        // Create title with pixel art styling
        const title = document.createElement('h1');
        title.className = 'text-6xl font-bold text-yellow-300 mb-2 tracking-wider text-center w-full transition-all duration-500 ease-out';
        title.style.textShadow = this.TITLE_SHADOW;
        title.style.fontFamily = 'monospace';
        title.textContent = 'EARTHMAN';
        title.style.opacity = '0';
        title.style.transform = 'translateY(-30px)';
        
        // Create subtitle
        const subtitle = document.createElement('p');
        subtitle.className = 'text-blue-200 text-base mb-4 font-mono text-center w-full transition-all duration-500 ease-out delay-100';
        subtitle.textContent = 'SAVE THE PLANET';
        subtitle.style.opacity = '0';
        subtitle.style.transform = 'translateY(-20px)';
        
        // Create menu options container
        this.optionsContainer = document.createElement('div');
        this.optionsContainer.className = 'space-y-2 w-full max-w-md transition-all duration-500 ease-out delay-200';
        this.optionsContainer.style.opacity = '0';
        this.optionsContainer.style.transform = 'translateY(20px)';
        this.optionsContainer.style.zIndex = '10';
        
        // Create options with pixel art styling
        this.optionElements = this.options.map((option, index) => {
            const optionElement = document.createElement('div');
            const isSelected = index === 0;
            optionElement.className = `${this.OPTION_BASE_CLASSES} ${
                isSelected ? this.SELECTED_OPTION_CLASSES : this.DEFAULT_OPTION_CLASSES
            }`;
            optionElement.style.textShadow = this.TEXT_SHADOW;
            optionElement.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
            optionElement.textContent = option.text;
            optionElement.dataset.index = index;
            optionElement.style.opacity = '0';
            optionElement.style.transform = 'translateY(20px)';
            optionElement.style.transitionDelay = `${300 + (index * 50)}ms`;
            
            return optionElement;
        });
        
        // Add options to container
        this.optionElements.forEach(element => {
            this.optionsContainer.appendChild(element);
        });
        
        // Create instructions content
        this.instructionsContent = document.createElement('div');
        this.instructionsContent.className = 'space-y-2 text-left w-full transition-all duration-500 ease-in-out';
        
        // Create instructions content structure
        const instructionsTitle = document.createElement('h2');
        instructionsTitle.className = 'text-xl font-bold text-yellow-300 mb-2 font-mono tracking-wide';
        instructionsTitle.style.textShadow = '2px 2px 0px #8B4513';
        instructionsTitle.textContent = 'HOW TO PLAY';
        
        const instructionsDiv = document.createElement('div');
        instructionsDiv.className = 'space-y-2 text-blue-100 font-mono text-sm';
        instructionsDiv.innerHTML = `
            <div class="flex">
                <div class="bg-blue-800 p-2 border border-blue-600 flex-1">
                    <p class="font-bold text-yellow-200 mb-2">GOAL:</p>
                    <ul class="list-none space-y-1 mb-2">
                        <li>• Save the planet by collecting all the trees while avoiding pollution obstacles.</li>
                        <li>• Environmental items are power-ups.</li>
                        <li>• You have 3 lives to complete the mission.</li>
                        <li>• Collect all trees to restore Earth's health!</li>
                    </ul>
                </div>
                <div class="bg-blue-800 p-2 border border-blue-600 flex-1">
                    <p class="font-bold text-yellow-200 mb-2">CONTROLS:</p>
                    <ul class="list-none space-y-1">
                        <li>• W/↑ - Up</li>
                        <li>• S/↓ - Down</li>
                        <li>• A/← - Left</li>
                        <li>• D/→ - Right</li>
                        <li>• ESC - Menu</li>
                    </ul>
                </div>
            </div>
        `;
        
        const backButton = document.createElement('button');
        backButton.id = 'back-to-main';
        backButton.className = 'mt-2 bg-green-600 text-white px-3 py-1 border-2 border-green-400 font-mono font-bold hover:bg-green-700 transition-all duration-300 ease-in-out transform hover:scale-105 text-sm';
        backButton.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        backButton.textContent = 'BACK TO MENU';
        
        // Add click event listener to back button
        backButton.addEventListener('click', () => this.showMainMenu());
        
        // Assemble instructions content
        this.instructionsContent.appendChild(instructionsTitle);
        this.instructionsContent.appendChild(instructionsDiv);
        this.instructionsContent.appendChild(backButton);
        
        this.instructionsContent.style.display = 'none';
        this.instructionsContent.style.visibility = 'hidden';
        this.instructionsContent.style.opacity = '0';
        this.instructionsContent.style.transform = 'translateX(-20px)';
        this.instructionsContent.style.zIndex = '0';
        
        // Create settings content
        this.settingsContent = document.createElement('div');
        this.settingsContent.className = 'space-y-2 text-left w-full transition-all duration-500 ease-in-out';
        
        // Create settings content structure
        const settingsTitle = document.createElement('h2');
        settingsTitle.className = 'text-xl font-bold text-yellow-300 mb-2 font-mono tracking-wide';
        settingsTitle.style.textShadow = '2px 2px 0px #8B4513';
        settingsTitle.textContent = 'SETTINGS';
        
        const settingsDiv = document.createElement('div');
        settingsDiv.className = 'space-y-2 text-blue-100 font-mono text-sm';
        settingsDiv.innerHTML = `
            <div class="bg-blue-800 p-2 border border-blue-600 flex justify-between items-center">
                <label class="font-bold text-yellow-200">SOUND EFFECTS</label>
                <input type="checkbox" id="sound-toggle" class="w-4 h-4 accent-blue-500" checked>
            </div>
            <div class="bg-blue-800 p-2 border border-blue-600 flex justify-between items-center">
                <label class="font-bold text-yellow-200">SHOW FPS</label>
                <input type="checkbox" id="fps-toggle" class="w-4 h-4 accent-blue-500" checked>
            </div>
        `;
        
        const backButtonSettings = document.createElement('button');
        backButtonSettings.id = 'back-to-main-settings';
        backButtonSettings.className = 'mt-2 bg-green-600 text-white px-3 py-1 border-2 border-green-400 font-mono font-bold hover:bg-green-700 transition-all duration-300 ease-in-out transform hover:scale-105 text-sm';
        backButtonSettings.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
        backButtonSettings.textContent = 'BACK TO MENU';
        
        // Add click event listener to back button
        backButtonSettings.addEventListener('click', () => this.showMainMenu());
        
        // Assemble settings content
        this.settingsContent.appendChild(settingsTitle);
        this.settingsContent.appendChild(settingsDiv);
        this.settingsContent.appendChild(backButtonSettings);
        
        this.settingsContent.style.display = 'none';
        this.settingsContent.style.visibility = 'hidden';
        this.settingsContent.style.opacity = '0';
        this.settingsContent.style.transform = 'translateX(-20px)';
        this.settingsContent.style.zIndex = '0';
        
        // Assemble menu
        this.menuContent.appendChild(title);
        this.menuContent.appendChild(subtitle);
        this.menuContent.appendChild(this.optionsContainer);
        this.menuContent.appendChild(this.instructionsContent);
        this.menuContent.appendChild(this.settingsContent);
        this.menuElement.appendChild(this.menuContent);
        
        // Add to DOM
        document.body.appendChild(this.menuElement);
        
        // Trigger entrance animation after a brief delay
        setTimeout(() => this.animateEntrance(), 50);
    }

    animateEntrance() {
        // Animate menu container
        this.menuElement.style.opacity = '1';
        this.menuElement.style.transform = 'scale(1)';
        
        // Animate menu content
        this.menuContent.style.opacity = '1';
        this.menuContent.style.transform = 'translateY(0)';
        
        // Animate title
        const title = document.querySelector('#game-menu h1');
        if (title) {
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }
        
        // Animate subtitle
        const subtitle = document.querySelector('#game-menu p');
        if (subtitle) {
            subtitle.style.opacity = '1';
            subtitle.style.transform = 'translateY(0)';
        }
        
        // Animate options container
        this.optionsContainer.style.opacity = '1';
        this.optionsContainer.style.transform = 'translateY(0)';
        
        // Animate individual options
        this.optionElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
        
        // Dispatch event that menu is now visible (for animated square)
        setTimeout(() => {
            window.dispatchEvent(new CustomEvent('menuVisible', { detail: { visible: true } }));
        }, 500); // Wait for all animations to complete
    }

    setupEventListeners() {
        // Handle option clicks
        this.optionElements.forEach((element, index) => {
            element.addEventListener('click', () => {
                this.selectOption(index);
            });
        });

        // Handle settings toggles
        this.setupSettingsToggles();

        // Handle keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (!this.isVisible) return;
            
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
                case 'Escape':
                    e.preventDefault();
                    if (this.menuState !== 'main') {
                        this.showMainMenu();
                    }
                    break;
            }
        });
    }

    setupSettingsToggles() {
        // FPS Toggle
        const fpsToggle = document.getElementById('fps-toggle');
        if (fpsToggle) {
            fpsToggle.addEventListener('change', (e) => {
                const fpsDisplay = document.getElementById('fps-display');
                const fpsContainer = fpsDisplay?.closest('.flex.items-center.space-x-2');
                if (fpsContainer) {
                    if (e.target.checked) {
                        fpsContainer.style.display = 'flex';
                    } else {
                        fpsContainer.style.display = 'none';
                    }
                }
            });
        }

        // Sound Toggle
        const soundToggle = document.getElementById('sound-toggle');
        if (soundToggle) {
            soundToggle.addEventListener('change', (e) => {
                // Handle sound toggle logic here
                const isEnabled = e.target.checked;
                // Sound effects toggled
                
                // Save state to localStorage for persistence
                localStorage.setItem('soundEnabled', isEnabled.toString());
                
                // Dispatch custom event to control audio
                window.dispatchEvent(new CustomEvent('soundToggle', { 
                    detail: { enabled: isEnabled } 
                }));
            });
        }


    }

    navigateUp() {
        this.currentOption = (this.currentOption - 1 + this.options.length) % this.options.length;
        this.updateOptionDisplay();
    }

    navigateDown() {
        this.currentOption = (this.currentOption + 1) % this.options.length;
        this.updateOptionDisplay();
    }

    updateOptionDisplay() {
        this.optionElements.forEach((element, index) => {
            const isSelected = index === this.currentOption;
            
            // Smooth transition for option changes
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

    // Update menu options based on game state
    updateMenuOptions() {
        if (this.gameStarted) {
            // Add resume option at the beginning
            this.options = [
                { text: "RESUME GAME", action: "resume" },
                { text: "START NEW GAME", action: "start" },
                { text: "SCOREBOARD", action: "scoreboard" },
                { text: "INSTRUCTIONS", action: "instructions" },
                { text: "SETTINGS", action: "settings" }
            ];
        } else {
            // Default options for first time
            this.options = [
                { text: "START GAME", action: "start" },
                { text: "SCOREBOARD", action: "scoreboard" },
                { text: "INSTRUCTIONS", action: "instructions" },
                { text: "SETTINGS", action: "settings" }
            ];
        }
        
        // Recreate option elements
        this.recreateOptionElements();
    }

    // Recreate option elements after options change
    recreateOptionElements() {
        // Clear existing options
        this.optionsContainer.innerHTML = '';
        
        // Create new option elements
        this.optionElements = this.options.map((option, index) => {
            const optionElement = document.createElement('div');
            const isSelected = index === 0;
            optionElement.className = `${this.OPTION_BASE_CLASSES} ${
                isSelected ? this.SELECTED_OPTION_CLASSES : this.DEFAULT_OPTION_CLASSES
            }`;
            optionElement.style.textShadow = this.TEXT_SHADOW;
            optionElement.style.cursor = `url('/assets/pointer.webp') 13 5, pointer`;
            optionElement.textContent = option.text;
            optionElement.dataset.index = index;
            
            // Add click event listener
            optionElement.addEventListener('click', () => {
                this.selectOption(index);
            });
            
            return optionElement;
        });
        
        // Add new options to container
        this.optionElements.forEach(element => {
            this.optionsContainer.appendChild(element);
        });
        
        // Reset current option to 0
        this.currentOption = 0;
        this.updateOptionDisplay();
    }

    selectOption(index) {
        const option = this.options[index];
        
        switch(option.action) {
            case 'start':
                this.gameStarted = true;
                this.hide();
                // Trigger new game start event
                window.dispatchEvent(new CustomEvent('gameStart', { detail: { newGame: true } }));
                break;
            case 'resume':
                this.hide();
                // Trigger resume game event
                window.dispatchEvent(new CustomEvent('gameStart', { detail: { newGame: false } }));
                break;
            case 'scoreboard':
                this.showScoreboard();
                break;
            case 'instructions':
                this.showInstructions();
                break;
            case 'settings':
                this.showSettings();
                break;
        }
    }

    // Helper method to switch menu layout
    switchMenuLayout(alignment = 'center') {
        const baseClasses = this.BASE_MENU_CLASSES;
        if (alignment === 'left') {
            this.menuContent.className = `${baseClasses} justify-start items-start text-left`;
        } else {
            this.menuContent.className = `${baseClasses} justify-center items-center text-center`;
        }
    }

    show() {
        // Ensure menu element exists and is properly styled
        if (!this.menuElement) {
            this.createMenuElement();
        }
        
        this.isVisible = true;
        this.menuElement.style.display = 'flex';
        
        // Reset initial state for smooth animation
        this.menuElement.style.opacity = '0';
        this.menuElement.style.transform = 'scale(0.95)';
        this.menuContent.style.opacity = '0';
        this.menuContent.style.transform = 'translateY(20px)';
        
        // Trigger entrance animation
        setTimeout(() => {
            this.menuElement.style.opacity = '1';
            this.menuElement.style.transform = 'scale(1)';
            
            setTimeout(() => {
                this.menuContent.style.opacity = '1';
                this.menuContent.style.transform = 'translateY(0)';
                
                // Dispatch event that menu is now visible (for animated square)
                window.dispatchEvent(new CustomEvent('menuVisible', { detail: { visible: true } }));
            }, 100);
        }, 50);
        
        this.showMainMenu();
    }

    hide() {
        // Smooth exit animation
        this.menuElement.style.opacity = '0';
        this.menuElement.style.transform = 'scale(0.95)';
        this.menuContent.style.opacity = '0';
        this.menuContent.style.transform = 'translateY(20px)';
        
        // Dispatch event that menu is now hidden (for animated square)
        window.dispatchEvent(new CustomEvent('menuVisible', { detail: { visible: false } }));
        
        // Hide after animation completes
        setTimeout(() => {
            this.isVisible = false;
            this.menuElement.style.display = 'none';
        }, 300);
    }

    // Method to set game started state (can be called from game logic)
    setGameStarted(started) {
        this.gameStarted = started;
        if (this.isVisible) {
            this.updateMenuOptions();
        }
    }

    // Method to completely reset element styles and hide them
    completelyHideElement(element) {
        if (element) {
            element.style.display = 'none';
            element.style.visibility = 'hidden';
            element.style.opacity = '0';
            element.style.zIndex = '-1';
            element.style.position = 'absolute';
            element.style.left = '-9999px';
            element.style.pointerEvents = 'none';
            element.style.transform = 'none';
            element.style.transition = 'none';
        }
    }

    // Method to reset element to visible state
    showElement(element) {
        if (element) {
            element.style.display = 'block';
            element.style.visibility = 'visible';
            element.style.zIndex = '10';
            element.style.position = 'relative';
            element.style.left = 'auto';
            element.style.pointerEvents = 'auto';
            element.style.transition = 'all 0.3s ease-in-out';
        }
    }

    // Enhanced showMainMenu with smooth transitions
    showMainMenu() {
        this.menuState = 'main';
        
        // Ensure menu content has correct styling
        if (this.menuContent) {
            this.menuContent.className = `${this.BASE_MENU_CLASSES} justify-center items-center text-center`;
            this.menuContent.style.width = this.MENU_DIMENSIONS.width;
            this.menuContent.style.height = this.MENU_DIMENSIONS.height;
        }
        
        // Smooth transition to main menu
        this.optionsContainer.style.opacity = '0';
        this.optionsContainer.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            // Hide other content properly with multiple methods
            this.completelyHideElement(this.instructionsContent);
            this.completelyHideElement(this.settingsContent);
            
            // Show and position main menu options
            this.showElement(this.optionsContainer);
            
            // Update menu options when returning to main menu
            this.updateMenuOptions();
            
            // Initialize HUD state based on settings
            this.initializeHUDState();
            
            // Animate options container back in
            setTimeout(() => {
                this.optionsContainer.style.opacity = '1';
                this.optionsContainer.style.transform = 'translateY(0)';
            }, 50);
        }, 200);
    }

    // Initialize HUD state based on settings
    initializeHUDState() {
        const fpsToggle = document.getElementById('fps-toggle');
        const fpsDisplay = document.getElementById('fps-display');
        const fpsContainer = fpsDisplay?.closest('.flex.items-center.space-x-2');
        
        if (fpsToggle && fpsContainer) {
            if (fpsToggle.checked) {
                fpsContainer.style.display = 'flex';
            } else {
                fpsContainer.style.display = 'none';
            }
        }

        // Initialize sound toggle state
        this.initializeSoundToggleState();
    }

    // Initialize sound toggle state based on current audio state
    initializeSoundToggleState() {
        const soundToggle = document.getElementById('sound-toggle');
        if (soundToggle) {
        const saved = localStorage.getItem('soundEnabled');
        const enabled = saved === null ? true : saved === 'true';
        soundToggle.checked = enabled;

        // Send one event so the game syncs AudioManager state
        window.dispatchEvent(new CustomEvent('soundToggle', { 
            detail: { enabled }
            }));
        }   
    }

    // Sync sound toggle state with current audio state
    syncSoundToggleState() {
        const soundToggle = document.getElementById('sound-toggle');
        if (soundToggle) {
            // Try to get current audio state from the game instance
            // For now, we'll assume it's enabled unless explicitly disabled
            // In a more complex implementation, you could store this in localStorage
            const currentState = localStorage.getItem('soundEnabled');
            if (currentState !== null) {
                soundToggle.checked = currentState === 'true';
            } else {
                soundToggle.checked = true; // Default to enabled
            }
        }
    }

    // Enhanced showInstructions with smooth transitions
    showInstructions() {
        this.menuState = 'instructions';
        
        // Immediately hide the options container completely
        this.optionsContainer.style.pointerEvents = 'none';
        this.optionsContainer.style.opacity = '0';
        this.optionsContainer.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            // Force complete hiding with multiple methods
            this.completelyHideElement(this.optionsContainer);
            
            // Show and position instructions content
            this.showElement(this.instructionsContent);
            this.completelyHideElement(this.settingsContent);
            
            // Change layout AFTER content is hidden to prevent jumping
            this.switchMenuLayout('left');
            
            // Smooth transition in
            setTimeout(() => {
                this.instructionsContent.style.opacity = '1';
                this.instructionsContent.style.transform = 'translateX(0)';
            }, 50);
        }, 200);
    }

    // Enhanced showSettings with smooth transitions
    showSettings() {
        this.menuState = 'settings';
        
        // Immediately hide the options container completely
        this.optionsContainer.style.pointerEvents = 'none';
        this.optionsContainer.style.opacity = '0';
        this.optionsContainer.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            // Force complete hiding with multiple methods
            this.completelyHideElement(this.optionsContainer);
            
            // Show and position settings content
            this.showElement(this.settingsContent);
            this.completelyHideElement(this.instructionsContent);
            
            // Change layout AFTER content is hidden to prevent jumping
            this.switchMenuLayout('left');
            
            // Sync sound toggle state with current audio state
            this.syncSoundToggleState();
            
            // Smooth transition in
            setTimeout(() => {
                this.settingsContent.style.opacity = '1';
                this.settingsContent.style.transform = 'translateX(0)';
            }, 50);
        }, 200);
    }

    showScoreboard() {
        this.hide();
        // Show scoreboard without player score (since we're not coming from a game)
        this.scoreboard.show(-1);
    }
    
    // Method to set game started state (called from main.js)
    setGameStarted(started) {
        this.gameStarted = started;
        this.updateMenuOptions();
    }
    
    // Simplified method to show main menu state after scoreboard close
    showMainMenuState() {
        this.menuState = 'main';
        this.show();
    }
}
