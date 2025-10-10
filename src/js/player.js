import { GAME_CONFIG } from './config.js';
import { map } from './map.js';

export class Player {
    constructor() {
        // Start at grid position (1,1) which corresponds to first open tile
        this.gridX = GAME_CONFIG.PLAYER.START_X;
        this.gridY = GAME_CONFIG.PLAYER.START_Y;

        // Pixel positions (for smooth movement)
        this.x = this.gridX * GAME_CONFIG.TILE_SIZE;
        this.y = this.gridY * GAME_CONFIG.TILE_SIZE;

        // Movement state
        this.targetGridX = this.gridX;
        this.targetGridY = this.gridY;
        this.isMoving = false;
        this.rotation = 0; // Track rotation in degrees

        // Sprite animation properties
        this.currentFrame = 0;
        this.totalFrames = 2; // Adjust this to match actual frames in your sprite sheet
        this.frameWidth = GAME_CONFIG.PLAYER.SIZE; // Width of each frame in pixels
        this.animationSpeed = 12; // Frames per second
        this.frameTimer = 0;
        this.isAnimating = false;

        this.speed = GAME_CONFIG.PLAYER.SPEED;
        this.element = null;
        this.cloneElement = null; // For tunnel transitions
        this.lives = GAME_CONFIG.PLAYER.LIVES; // Player starts with 3 hearts
        this.isInvulnerable = false; // Temporary invulnerability after getting hit
        this.invulnerabilityTimer = 0;
        
        // Power-up system
        this.hasPowerUp = false;
        this.powerUpTimer = 0;
    }

    //define the earth
    createElement() {
        this.element = document.createElement('div');
        this.element.className = 'absolute w-6 h-6 earth-sprite';
        this.element.style.zIndex = '10';

        // Position the Earth element relative to the game map
        const gameMap = document.getElementById('game-map');
        if (gameMap) {
            gameMap.appendChild(this.element);
        }
    }

    // Check if a grid position is valid (walkable path)
    isValidTile(gridX, gridY) {
        if (gridY < 0 || gridY >= map.length || gridX < 0 || gridX >= map[0].length) {
            return false;
        }
        return map[gridY][gridX] === 0 || map[gridY][gridX] === 2;
    }


    update(movementInput, deltaTime) {
        const moveSpeed = (this.speed * deltaTime) / 1000;

        // Update sprite animation
        this.updateAnimation(deltaTime);
        
        // Update invulnerability timer
        if (this.isInvulnerable) {
            this.invulnerabilityTimer -= deltaTime;
            if (this.invulnerabilityTimer <= 0) {
                this.isInvulnerable = false;
                if (this.element) {
                    this.element.style.animation = ''; // Remove blink animation
                    this.element.style.opacity = '1'; // Reset opacity
                }
            }
        }
        
        // Update power-up timer
        this.updatePowerUp(deltaTime);

        // If not currently moving, check for input to start movement
        if (!this.isMoving) {
            let direction = null;
            if (movementInput.up) direction = 'up';
            else if (movementInput.down) direction = 'down';
            else if (movementInput.left) direction = 'left';
            else if (movementInput.right) direction = 'right';

            if (direction) {
                this.startMovement(direction);
            }
        }

        // If moving, continue movement
        if (this.isMoving) {
            this.continueMovement(moveSpeed);
        }
    }

    startMovement(direction) {
        let newGridX = this.gridX;
        let newGridY = this.gridY;

        // Calculate new grid position
        switch (direction) {
            case 'up': newGridY -= 1; break;
            case 'down': newGridY += 1; break;
            case 'left': newGridX -= 1; break;
            case 'right': newGridX += 1; break;
        }

        // Handle tunnel transitions for row 10 (the portal row)
        if (this.gridY === 10) {
            // If moving left from position 0, start tunnel transition
            if (this.gridX === 0 && direction === 'left') {
                this.startTunnelTransition('left');
                this.targetGridX = -1;
                this.targetGridY = 10;
                this.isMoving = true;
                this.updateRotation(direction);
                this.startAnimation();
                return;
            }
            // If moving right from position 29, start tunnel transition
            else if (this.gridX === 29 && direction === 'right') {
                this.startTunnelTransition('right');
                this.targetGridX = 30;
                this.targetGridY = 10;
                this.isMoving = true;
                this.updateRotation(direction);
                this.startAnimation();
                return;
            }
        }

        // Check if new position is valid
        if (this.isValidTile(newGridX, newGridY)) {
            this.isMoving = true;
            this.targetGridX = newGridX;
            this.targetGridY = newGridY;
            this.updateRotation(direction);
            this.startAnimation();
        }
    }

    continueMovement(moveSpeed) {
        const targetPixelX = this.targetGridX * GAME_CONFIG.TILE_SIZE;
        const targetPixelY = this.targetGridY * GAME_CONFIG.TILE_SIZE;

        const dx = targetPixelX - this.x;
        const dy = targetPixelY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance <= moveSpeed) {
            // Reached target - snap to grid
            this.x = targetPixelX;
            this.y = targetPixelY;
            this.gridX = this.targetGridX;
            this.gridY = this.targetGridY;
            this.isMoving = false;
            this.stopAnimation();

            // Check if we need to complete tunnel transition
            if (this.gridY === 10 && (this.gridX <= -1 || this.gridX >= 30)) {
                this.completeTunnelTransition();
            }
        } else {
            // Move toward target
            this.x += (dx / distance) * moveSpeed;
            this.y += (dy / distance) * moveSpeed;

            // Update clone during tunnel transition
            this.updateClone(moveSpeed);
        }
    }

    updateRotation(direction) {
        switch (direction) {
            case 'up': this.rotation = -90; break;
            case 'down': this.rotation = 90; break;
            case 'left': this.rotation = 180; break;
            case 'right': this.rotation = 0; break;
        }
    }

    updateAnimation(deltaTime) {
        if (!this.isAnimating) return;

        this.frameTimer += deltaTime;
        const frameInterval = 1000 / this.animationSpeed; // Convert FPS to milliseconds

        if (this.frameTimer >= frameInterval) {
            this.currentFrame = (this.currentFrame + 1) % this.totalFrames;
            this.updateSpriteFrame();
            this.frameTimer = 0;
        }
    }

    updateSpriteFrame() {
        if (this.element) {
            const offsetX = -this.currentFrame * this.frameWidth;
            this.element.style.backgroundPosition = `${offsetX}px 0`;
        }
    }

    startAnimation() {
        this.isAnimating = true;
        this.frameTimer = 0;
    }

    stopAnimation() {
        this.isAnimating = false;
        this.currentFrame = 0;
        this.updateSpriteFrame(); // Reset to first frame
    }

    startTunnelTransition(direction) {
        // Create clone element that will animate from the opposite side
        this.cloneElement = document.createElement('div');
        this.cloneElement.className = 'absolute w-6 h-6 earth-sprite';
        this.cloneElement.style.zIndex = '10';

        // Set up clone's starting and ending positions
        if (direction === 'left') {
            // Clone starts at right edge and moves to position 29
            this.cloneElement.style.transform = `translate(${30 * GAME_CONFIG.TILE_SIZE}px, ${this.y}px) rotate(${this.rotation}deg)`;
            this.cloneTargetX = 29 * GAME_CONFIG.TILE_SIZE;
        } else {
            // Clone starts at left edge and moves to position 0  
            this.cloneElement.style.transform = `translate(${-1 * GAME_CONFIG.TILE_SIZE}px, ${this.y}px) rotate(${this.rotation}deg)`;
            this.cloneTargetX = 0 * GAME_CONFIG.TILE_SIZE;
        }

        this.cloneCurrentX = direction === 'left' ? 30 * GAME_CONFIG.TILE_SIZE : -1 * GAME_CONFIG.TILE_SIZE;

        // Add clone to game map
        const gameMap = document.getElementById('game-map');
        if (gameMap) {
            gameMap.appendChild(this.cloneElement);
        }
    }

    updateClone(moveSpeed) {
        if (this.cloneElement) {
            // Move clone towards its target at the same speed as main player
            const dx = this.cloneTargetX - this.cloneCurrentX;
            const distance = Math.abs(dx);

            if (distance <= moveSpeed) {
                // Clone reached target
                this.cloneCurrentX = this.cloneTargetX;
            } else {
                // Move clone towards target
                this.cloneCurrentX += (dx / distance) * moveSpeed;
            }

            this.cloneElement.style.transform = `translate(${this.cloneCurrentX}px, ${this.y}px) rotate(${this.rotation}deg)`;
        }
    }

    completeTunnelTransition() {
        // Remove clone and teleport main player
        if (this.cloneElement) {
            this.cloneElement.remove();
            this.cloneElement = null;
        }

        // Teleport main player to opposite side
        if (this.gridX <= -1) {
            this.gridX = 29;
            this.x = this.gridX * GAME_CONFIG.TILE_SIZE;
        } else if (this.gridX >= 30) {
            this.gridX = 0;
            this.x = this.gridX * GAME_CONFIG.TILE_SIZE;
        }
    }

    takeDamage() {
        if (this.isInvulnerable || this.lives <= 0) return false;
        
        this.lives--;
        this.isInvulnerable = true;
        this.invulnerabilityTimer = GAME_CONFIG.PLAYER.INVULNERABLE_TIME; // 2 seconds of invulnerability
        
        // Start CSS blink animation
        if (this.element) {
            this.element.style.animation = 'playerBlink 0.2s infinite';
        }
        
        // Update lives display
        this.updateLivesDisplay();
        
        return this.lives > 0; // Return false if game over
    }
    
    updateLivesDisplay() {
        const livesDisplay = document.getElementById('lives-display');
        if (livesDisplay) {
            // Clear existing hearts
            livesDisplay.innerHTML = '';
            
            // Add hearts based on current lives
            for (let i = 0; i < this.lives; i++) {
                const heartImg = document.createElement('img');
                heartImg.className = 'w-5 h-5';
                heartImg.src = './assets/heart.webp';
                heartImg.alt = 'life';
                livesDisplay.appendChild(heartImg);
            }
        }
    }
    
    checkCollisionWithGhost(ghost) {
        if (this.isInvulnerable) return false;
        
        // If this is an ally ghost and we've already eaten an ally, block collision
        if (ghost.constructor && ghost.constructor.name === 'AllyGhost') {
            // Check if the game object is accessible and if ally collisions are blocked
            if (ghost.hasBeenEaten) {
                return false;
            }
        }
        
        const distance = Math.sqrt(
            Math.pow(this.x - ghost.x, 2) + 
            Math.pow(this.y - ghost.y, 2)
        );
        
        // Collision threshold (approximately one tile)
        return distance < GAME_CONFIG.TILE_SIZE * 0.8;
    }

    render() {
        if (this.element) {
            this.element.style.transform = `translate(${this.x}px, ${this.y}px) rotate(${this.rotation}deg)`;
        }
    }
    
    activatePowerUp(durationMs) {
        this.hasPowerUp = true;
        this.powerUpTimer = durationMs;
    }
    
    updatePowerUp(deltaTime) {
        if (this.hasPowerUp) {
            this.powerUpTimer -= deltaTime;
            if (this.powerUpTimer <= 0) {
                this.deactivatePowerUp();
            }
        }
    }
    
    deactivatePowerUp() {
        this.hasPowerUp = false;
        this.powerUpTimer = 0;
        
        // Remove visual effects
        if (this.element) {
            this.element.style.boxShadow = 'none';
            this.element.style.borderRadius = '0';
        }
    }
}