import { Game } from "./game.js"
import { Menu } from "./menu/menu.js"
import { AnimatedSquare } from "./menu/menuAnimation.js"

document.addEventListener('DOMContentLoaded', () => {
    
    const menu = new Menu();
    let game = null;
    let isGameStarted = false;
    
    // Initialize the animated square
    const animatedSquare = new AnimatedSquare();

    // Listen for menu visibility to show animated square
    window.addEventListener('menuVisible', (event) => {
        if (event.detail.visible) {
            animatedSquare.show();
        } else {
            animatedSquare.hide();
        }
    });

    // Listen for game start event from menu
    window.addEventListener('gameStart', (event) => {
        const { newGame } = event.detail || {};
        
        if (newGame) {
            // Start a completely new game - reset everything
            if (game) {
                // Clean up existing game if it exists
                game.pause();
                // Force cleanup of any remaining DOM elements
                const existingPlayers = document.querySelectorAll('.earth-sprite');
                existingPlayers.forEach(player => player.remove());
            }
            game = new Game();
            game.start();
            isGameStarted = true;
            
            // Hide animated square when game starts
            animatedSquare.hide();
            
            // Initialize FPS display
            const fpsDisplay = document.getElementById('fps-display');
            if (fpsDisplay) {
                fpsDisplay.textContent = '0';
            }
        } else {
            // Resume existing game
            if (!isGameStarted) {
                // First time starting the game
                game = new Game();
                game.start();
                isGameStarted = true;
                
                // Hide animated square when game starts
                animatedSquare.hide();
                
                // Initialize FPS display
                const fpsDisplay = document.getElementById('fps-display');
                if (fpsDisplay) {
                    fpsDisplay.textContent = '0';
                }
            } else {
                // Resume paused game
                game.resume();
                // Hide animated square when game resumes
                animatedSquare.hide();
            }
        }
    });

    // Listen for show main menu event from game over menu
    window.addEventListener('showMainMenu', (event) => {
        const { resetToMain } = event.detail || {};
        if (resetToMain) {
            // Reset menu to initial state (not paused state)
            menu.setGameStarted(false);
            
            isGameStarted = false;
            if(game){
                game.pause();
            }
            const gameMap = document.getElementById('game-map');
            if(gameMap){
                gameMap.innerHTML = '';
            }
        }
        menu.show();
        // Show animated square when menu is shown
        animatedSquare.show();
    });

    // Listen for ESC key to pause/unpause game
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Escape') {
            if(game && game.gameOver) {
                menu.setGameStarted(false);
                isGameStarted = false;
                menu.show();
                animatedSquare.show();
                return;
            }
            if (isGameStarted){
                if(game.isRunning){
                    game.pause();
                    menu.show();
                    animatedSquare.show();
                
            } else {
                    game.resume();
                    menu.hide();
                    animatedSquare.hide();
                }
            }
        }
    });

    // Listen for pause button click in HUD
    const pauseButton = document.getElementById('pause-button');
    if (pauseButton) {
        pauseButton.addEventListener('click', (e) => {
            e.preventDefault();
            if (isGameStarted && game) {
                if (game.isRunning) {
                    game.pause();
                    menu.show();
                    // Show animated square when menu is shown
                    animatedSquare.show();
                } else {
                    game.resume();
                    menu.hide();
                    // Hide animated square when game resumes
                    animatedSquare.hide();
                }
            }
        });
    }
});