import { GhostBase } from './ghostBase.js';

export class AllyGhost extends GhostBase {
    constructor(options) {
        super(options);
        this.hasBeenEaten = false; // Track if this ally has been eaten
    }

    
    disappear() {
        // Make the eaten ally completely disappear
        if (this.element) {
            this.element.style.display = 'none';
        }
    }
    
    applyEatenVisualEffect() {
        if (this.element) {
            // Make the ally semi-transparent and greyed out
            this.element.style.opacity = '0.5';
            this.element.style.filter = 'grayscale(100%) brightness(0.7)';
        }
    }
    
    applyGreyedOutEffect() {
        if (this.element) {
            // Apply greyed out effect to show this ally cannot be eaten
            this.element.style.opacity = '0.5';
            this.element.style.filter = 'grayscale(100%) brightness(0.7)';
        }
    }
    
    resetToNormal() {
        if (this.element && !this.hasBeenEaten) {
            // Reset to normal appearance if this ally hasn't been eaten
            this.element.style.opacity = '1';
            this.element.style.filter = 'none';
        }
    }
    
    // Override setEaten to prevent actual removal
    setEaten() {
        // Don't actually remove the ally, just mark it as eaten
        this.hasBeenEaten = true;
        this.disappear(); // Make it disappear instead of just greyed out
    }
    
    // Override createElement to apply visual effect if already eaten
    createElement() {
        super.createElement();
        // If this ally has already been eaten, apply the visual effect
        if (this.hasBeenEaten) {
            this.applyEatenVisualEffect();
        }
    }
    
}