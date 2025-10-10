import { GAME_CONFIG } from '../config.js';
import { map } from '../map.js';

const DIRS = {
    up: {dx: 0, dy: -1, opposite: 'down'},
    down: {dx: 0, dy: 1, opposite: 'up'},
    left: {dx: -1, dy: 0, opposite: 'right'},
    right: {dx: 1, dy: 0, opposite: 'left'},
};

export class GhostBase {
    constructor({gridX, gridY, image, baseSpeed, speedFrightened}){
        this.gridX = gridX;
        this.gridY = gridY;
        this.x = gridX * GAME_CONFIG.TILE_SIZE;
        this.y = gridY * GAME_CONFIG.TILE_SIZE;

        this.targetGridX = gridX;
        this.targetGridY = gridY;
        this.isMoving = false;
        this.direction = null;
        this.mode = 'normal';
        this.baseSpeed = baseSpeed ?? GAME_CONFIG.GHOST.SPEED;
        this.speedFrightened = speedFrightened ?? GAME_CONFIG.GHOST.FRIGHTENED_SPEED;
        this.baseImage = image;
        this.modeTimer = 0;

        this.stuckTimer = 0;
        this.stuckThreshold = GAME_CONFIG.GHOST.STUCK_THRESHOLD;
        this.preferredDirections = ['up', 'down', 'left', 'right'];
        this.element = null;
    }

    createElement(){
        this.element = document.createElement('div');
        this.element.className = "absolute w-6 h-6 rounded-sm ghost";
        this.element.style.backgroundImage = `url(${this.baseImage})`;
        this.element.style.backgroundSize = 'cover';
        this.element.style.zIndex = '9';

        const gameMap = document.getElementById('game-map');
        if(gameMap) {
            gameMap.appendChild(this.element);
            this.element.style.transform = `translate(${this.x}px, ${this.y}px)`;
            this.forceNewDirection();
        }
    }

    currentSpeed(){
        return this.mode === 'frightened' ? this.speedFrightened : this.baseSpeed;
    }

    setFrightened(durationMs = GAME_CONFIG.GHOST.FRIGHTENED_DURATION){
        if(this.mode === 'eaten') return;
        this.mode = 'frightened';
        this.modeTimer = durationMs;
        if (this.element) this.element.style.filter = 'hue-rotate(180deg)';
        this.forceNewDirection();
    }

    setEaten(){
        this.mode = 'eaten';
        this.element?.remove();
        this.element = null;
    }

    backToNormal(){
        this.mode = 'normal';
        this.modeTimer = 0;
        this.element && (this.element.style.filter = 'none');
    }

    isValidTile(gridX, gridY) {
        if (gridY < 0 || gridY >= map.length || gridX < 0 || gridX >= map[0].length) return false;
        const cell = map[gridY][gridX];
        return cell === 0 || cell === 2;
    }

    countValidMoves(gridX, gridY) {
        let count = 0;
        for (const d of Object.values(DIRS)) {
            const nx = gridX + d.dx, ny = gridY + d.dy;
            if (this.isValidTile(nx, ny)) count++;
        }
        return count;
    }

    chooseNextDirection(){
        const options = [];
        for (const [name, d] of Object.entries(DIRS)) {
            const nx = this.gridX + d.dx, ny = this.gridY + d.dy;
            if(this.isValidTile(nx,ny)) options.push(name);
        }
        if(!options.length) return null;
        
        // revemove the opposite direction from direction options to avoid
        const avoid = this.direction ? DIRS[this.direction].opposite : null;
        const filtered = options.filter(o => o !== avoid);
        const pool = filtered.length ? filtered : options;

        if (this.mode === 'frightened') {
            return pool[Math.floor(Math.random() * pool.length)];
        }

        if (this.direction && options.includes(this.direction) && Math.random() < 0.6) {
            return this.direction;
        }

        const directionScores = {};
        for (const dir of pool) {
            const d = DIRS[dir];
            const nx = this.gridX + d.dx, ny = this.gridY + d.dy;
            const futureMoves = this.countValidMoves(nx, ny);
            directionScores[dir] = futureMoves;
        }
        if (Math.random() < 0.7) {
            const bestDirection = Object.entries(directionScores)
                .reduce((best, [dir, score]) => score > best.score ? {dir, score} : best, {dir: pool[0], score: -1});
            return bestDirection.dir;
        }
        return pool[Math.floor(Math.random() * pool.length)];
    }

    forceNewDirection() {
        this.isMoving = false;
        this.direction = null;
        this.stuckTimer = 0;
        const dir = this.chooseNextDirection();
        if (dir) this.startMovement(dir);
    }

    startMovement(direction){
        if(!direction) return;
        const d = DIRS[direction];
        const nx = this.gridX + d.dx;
        const ny = this.gridY + d.dy;
        if(!this.isValidTile(nx,ny)) return;

        this.direction = direction;
        this.targetGridX = nx;
        this.targetGridY = ny;
        this.isMoving = true;
    }

    continueMovement(deltaTime){
        if (isNaN(this.x) || isNaN(this.y)) {
            this.x = this.gridX * GAME_CONFIG.TILE_SIZE;
            this.y = this.gridY * GAME_CONFIG.TILE_SIZE;
        }
        const moveSpeed = (this.currentSpeed() * deltaTime) / 1000;
        const tx = this.targetGridX * GAME_CONFIG.TILE_SIZE;
        const ty = this.targetGridY * GAME_CONFIG.TILE_SIZE;
        const dx = tx - this.x;
        const dy = ty - this.y;
        const dist = Math.hypot(dx,dy);

        if(dist <= moveSpeed){
            this.x = tx; 
            this.y = ty;
            this.gridX = this.targetGridX; 
            this.gridY = this.targetGridY;
            this.isMoving = false;
        } else {
            this.x += (dx / dist) * moveSpeed;
            this.y += (dy / dist) * moveSpeed;
        }
    }

    update(deltaTime){
        if(this.mode === 'frightened'){
            this.modeTimer -= deltaTime;
            if(this.modeTimer <= 0) this.backToNormal();
        }
        if(!this.element) return;

        if (!this.isMoving) {
            this.stuckTimer += deltaTime;
            if (this.stuckTimer > this.stuckThreshold) this.forceNewDirection();
        } else {
            this.stuckTimer = 0;
        }

        if(!this.isMoving) {
            const dir = this.chooseNextDirection();
            if (dir) this.startMovement(dir);
            else this.forceNewDirection();
        } else {
            this.continueMovement(deltaTime);
        }
        this.render();
    }

    render(){
        if (this.element){
            if (isNaN(this.x) || isNaN(this.y)) {
                this.x = this.gridX * GAME_CONFIG.TILE_SIZE;
                this.y = this.gridY * GAME_CONFIG.TILE_SIZE;
            }
            
            let transform;
            
            // Check if this is a jet and apply rotation
            if (this.baseImage && this.baseImage.includes('Jet.webp')) {
                // For jet, apply rotation based on direction
                let rotation = 0;
                switch (this.direction) {
                    case 'up': rotation = -90; break;
                    case 'down': rotation = 90; break;
                    case 'left': rotation = 180; break;
                    case 'right': rotation = 0; break;
                }
                transform = `translate(${this.x}px, ${this.y}px) rotate(${rotation}deg)`;
            } else {
                // For other elements, keep horizontal mirroring when moving left
                let scaleX = 1;
                if (this.direction === 'left') {
                    scaleX = -1;
                }
                transform = `translate(${this.x}px, ${this.y}px) scaleX(${scaleX})`;
            }
            
            this.element.style.transform = transform;
        }
    }
}