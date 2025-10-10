import { Player } from "./player.js";
import { GAME_CONFIG } from './config.js';
import { renderMap, map } from './map.js';
import { AllyGhost } from './ghosts/allyGhost.js';
import { initCollectibles, tryCollect, resetCollectibles, awardScore } from "./systems/scoreCollect.js";
import { GameOverMenu } from './menu/menuGameOver.js';
import { WinMenu } from './menu/menuWin.js';
import { AudioManager } from './systems/audio.js';
import { handleCollisions } from "./systems/collision.js";
import { timer } from './systems/timer.js';
import { GhostBase } from "./ghosts/ghostBase.js";


export class Game {
    constructor() {
        this.isRunning = false;
        this.isPaused = false;
        this.lastTime = 0;
        this.targetFPS = GAME_CONFIG.TARGET_FPS;
        this.frameTime = GAME_CONFIG.FRAME_TIME;

        // FPS tracking
        this.fps = 0;
        this.frameCount = 0;
        this.lastFpsUpdate = 0;
        this.fpsUpdateInterval = 1000; // Update FPS display every 1000ms (1 second)

        // Timer tracking
        this.gameStartTime = 0;
        this.totalGameTime = 0;
        this.pausedTime = 0
        this.lastPausedTime = 0;
        this.isTimerRunning = false;
        this.lastTimerUpdate = 0;
        this.timerUpdateInterval = 100;

        // Ally collision tracking
        this.hasEatenAnyAlly = false; // Global flag to prevent multiple ally collisions
        this.lastAllyCollisionTime = 0; // Timestamp of last ally collision
        this.allyCollisionCooldown = 1000; // 1 second cooldown between ally collisions
        this.alliesEatenThisCycle = 0; // Track how many allies eaten in current power-up cycle

        
      // Ghost setup
        this.enemies = (GAME_CONFIG.GHOST.START_POSITIONS || []).map(sp =>
         new GhostBase({ 
             gridX: sp.gridX, 
             gridY: sp.gridY, 
             image: sp.image,
             baseSpeed: GAME_CONFIG.GHOST.SPEED
            })
        );
        this.allies = (GAME_CONFIG.ALLIES.START_POSITIONS || []).map(sp =>
            new AllyGhost({
                gridX: sp.gridX,
                gridY: sp.gridY,
                image: sp.image,
                baseSpeed: GAME_CONFIG.ALLIES.SPEED
            })
        );


        this.player = new Player();
        this.keys = {};
        this.gameOver = false;
        this.gameOverMenu = new GameOverMenu();
        this.winMenu = new WinMenu();
        
        // Initialize audio system
        this.audioManager = new AudioManager();
        this.initAudio();
        
        this.setupGame();
    }

    async initAudio() {
        try {
            await this.audioManager.init(); // centralized in audio.js
        } catch (error) {
            console.warn('Some audio files failed to load:', error);
        }
    }

    setupGame() {
        // Clean up any existing game elements first
        this.cleanup();

        // Reset timer
        timer.reset(this);
        
                // Reset ally collision tracking
        this.hasEatenAnyAlly = false;
        this.lastAllyCollisionTime = 0;
        this.alliesEatenThisCycle = 0;
        
        // Reset allies and enemies to their original state
        this.allies = (GAME_CONFIG.ALLIES.START_POSITIONS || []).map(sp =>
            new AllyGhost({
                gridX: sp.gridX,
                gridY: sp.gridY,
                image: sp.image,
                baseSpeed: GAME_CONFIG.ALLIES.SPEED
            })
        );
        
        this.enemies = (GAME_CONFIG.GHOST.START_POSITIONS || []).map(sp =>
            new GhostBase({ 
                gridX: sp.gridX, 
                gridY: sp.gridY, 
                image: sp.image,
                baseSpeed: GAME_CONFIG.GHOST.SPEED
            })
        );

        resetCollectibles(map);

        // Render the map first
        renderMap();

        //initialize collectibles
        initCollectibles(map);

        // Create the earth element
        this.player.createElement();
        this.enemies.forEach(g => g.createElement());
        this.allies.forEach(g => g.createElement());
        
        // Ensure all allies are in their normal state
        this.allies.forEach(ally => {
            if (ally.element) {
                ally.element.style.display = 'block';
                ally.element.style.opacity = '1';
                ally.element.style.filter = 'none';
            }
        });
        
        // Reset UI displays for new game
        this.player.updateLivesDisplay();
        
        // Reset power-up state
        this.player.deactivatePowerUp();
        
        // Hide frightened timer
        this.hideFrightenedTimer();



        // Listen for keyboard inputs
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
        });

        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // Listen for sound toggle events from menu
        window.addEventListener('soundToggle', (event) => {
            const { enabled } = event.detail;
            this.audioManager.setEnabled(enabled);
        });

        // Initialize audio state from localStorage
        const savedSoundState = localStorage.getItem('soundEnabled');
        if (savedSoundState !== null) {
            const soundEnabled = savedSoundState === 'true';
            this.audioManager.setEnabled(soundEnabled);
        }
    }

    cleanup() {
        // Remove any existing player elements
        const existingPlayers = document.querySelectorAll('.earth-sprite');
        existingPlayers.forEach(player => player.remove());

        // Clear any existing game map
        const gameMap = document.getElementById('game-map');
        if (gameMap) {
            gameMap.innerHTML = '';
        }

        // Reset keyboard state
        this.keys = {};
    }

    start() {
        this.isRunning = true;
        this.isPaused = false;
        timer.start(this);
        requestAnimationFrame((time) =>{
            this.lastTime = time;
            this.lastFpsUpdate = time;
            this.frameCount = 0;
            this.gameLoop(time);
        })
        
    }

    pause() {
        this.isPaused = true;
        this.audioManager.pauseAll();
        this.isRunning = false;
        timer.pause(this);

        //bug fix to stop player movement to avoid stuck states
        this.keys = {};
        if(this.player){
            this.player.isMoving = false;
            this.player.stopAnimation();
        }
    }

    resume() {
        this.isPaused = false;
        this.audioManager.resumeAll();
        this.isRunning = true;
        timer.resume(this);

        // Reset timing and start 
        this.lastTime = performance.now();
        this.lastFpsUpdate = this.lastTime;
        this.frameCount = 0;
        requestAnimationFrame((time)=>{
            this.lastTime = time;
            this.gameLoop(time);
        });
    
    }

    gameLoop(currentTime) {
        if (!this.isRunning || this.isPaused) return;
        
        const deltaTime = currentTime - this.lastTime;

        // Update FPS tracking
        this.updateFPS(currentTime);
        timer.update(this,currentTime);
        this.update(deltaTime);
        this.render();
        this.lastTime = currentTime;

        requestAnimationFrame((time) => this.gameLoop(time));
    }


    updateFPS(currentTime) {
        this.frameCount++;

        // Update FPS display every second for smooth reading
        if (currentTime - this.lastFpsUpdate >= this.fpsUpdateInterval) {
            // Calculate FPS based on actual frame count and time interval
            this.fps = Math.round((this.frameCount * 1000) / this.fpsUpdateInterval);
            this.updateFPSDisplay();

            // Reset counters
            this.frameCount = 0;
            this.lastFpsUpdate = currentTime;
        }
    }

    updateFPSDisplay() {
        const fpsDisplay = document.getElementById('fps-display');
        if (fpsDisplay) {
            fpsDisplay.textContent = this.fps;
        }
    }
    

    update(deltaTime) {
        // Get movement input
        const movementInput = {
            up: this.keys['KeyW'] || this.keys['ArrowUp'],
            down: this.keys['KeyS'] || this.keys['ArrowDown'],
            left: this.keys['KeyA'] || this.keys['ArrowLeft'],
            right: this.keys['KeyD'] || this.keys['ArrowRight'],
        };

        // Update player
        this.player.update(movementInput, deltaTime);

        // Check if power-up just ended to reset ally collision state
        if (this.player.hasPowerUp === false && this.alliesEatenThisCycle > 0) {
            // Reset visual state of remaining allies so they can be eaten again
            this.allies.forEach(ally => {
                if (!ally.hasBeenEaten) {
                    ally.resetToNormal();
                }
            });
            
        }

        //collection when player is on a tile; returs true when all collected
        if (tryCollect(map, this.player.gridX, this.player.gridY)) {
            this.pause();
            this.handleWin();
        }

        handleCollisions(this);

        // Update ghosts
        this.enemies.forEach(g => g.update(deltaTime));
        this.allies.forEach(g => g.update(deltaTime));
     }

   

    handleGameOver() {
        this.gameOver = true;
        this.pause();
        this.isTimerRunning = false;

        // Play lose sound
        this.audioManager.playSound('lose', 0.8);

        // Get current score from the score system
        const scoreDisplay = document.getElementById('score-display');
        const currentScore = scoreDisplay ? parseInt(scoreDisplay.textContent) || 0 : 0;
        
        
        // Show game over menu with score and time using the correctly calculated totalGameTime
        this.gameOverMenu.show(currentScore, Math.floor(this.totalGameTime / 1000));
    }

    handleWin() {
        this.gameOver = true;
        this.pause();

        // Get current score from the score system
        const scoreDisplay = document.getElementById('score-display');
        const currentScore = scoreDisplay ? parseInt(scoreDisplay.textContent) || 0 : 0;
        
        
        // Show win menu with score and time using the correctly calculated totalGameTime
        this.winMenu.show(currentScore, Math.floor(this.totalGameTime / 1000));
        this.audioManager.playSound('win', 0.8);
    }

    render() {
        if (!this.gameOver) {
            this.player.render();
            this.enemies.forEach(g => g.render());
            this.allies.forEach(g => g.render());
        }
    }
    
    showFrightenedTimer(durationMs) {
        const container = document.getElementById('frightened-timer-container');
        const bar = document.getElementById('frightened-timer-bar');
        const text = document.getElementById('frightened-timer-text');
  
        if (container && bar && text) {
            // Show the timer
            container.classList.remove('hidden');
  
            // Store timer state for pausing
            this.frightenedTimerState = {
                startTime: Date.now(),
                duration: durationMs,
                pausedTime: 0,
                lastPauseTime: null
            };
  
            const updateTimer = () => {
                // Skip updating if game is paused
                if (this.isPaused) {
                    if (!this.frightenedTimerState.lastPauseTime) {
                        this.frightenedTimerState.lastPauseTime = Date.now();
                    }
                    requestAnimationFrame(updateTimer);
                    return;
                }
  
                // If we just resumed from pause, add paused time
                if (this.frightenedTimerState.lastPauseTime) {
                    this.frightenedTimerState.pausedTime += Date.now() -
    this.frightenedTimerState.lastPauseTime;
                    this.frightenedTimerState.lastPauseTime = null;
                }
  
                const now = Date.now();
                const elapsed = (now - this.frightenedTimerState.startTime) -
    this.frightenedTimerState.pausedTime;
                const remaining = Math.max(0, this.frightenedTimerState.duration - elapsed);
                const progress = (remaining / this.frightenedTimerState.duration) * 100;
  
                // Update the bar using transform for better performance
                bar.style.transform = `scaleX(${progress / 100})`;
  
                // Update the text
                const seconds = (remaining / 1000).toFixed(1);
                text.textContent = `${seconds}s`;
  
                bar.style.background = 'linear-gradient(90deg, #fc8403 0%, #ff9421 50%, #ffb86b 100%)'; 
  
                if (remaining > 0) {
                    requestAnimationFrame(updateTimer);
                } else {
                    // Hide the timer when done
                    this.hideFrightenedTimer();
                }
            };
  
            updateTimer();
        }
    }
    
    hideFrightenedTimer() {
        const container = document.getElementById('frightened-timer-container');
        if (container) {
            container.classList.add('hidden');
        }
        this.frightenedTimerState = null;
    }
}