export class AnimatedSquare {
    constructor() {
        this.element = null;
        this.animationId = null;
        this.rotation = 0;
        
        this.createSquare();
        this.startAnimation();
    }

    createSquare() {
        // Create the square element
        this.element = document.createElement('div');
        this.element.id = 'animated-square';
        
        // Use inline styles to ensure visibility
        this.element.style.position = 'fixed';
        this.element.style.top = '20px';
        this.element.style.left = '20px';
        this.element.style.width = '10px';
        this.element.style.height = '10px';
        this.element.style.backgroundColor = '#101828';
        this.element.style.zIndex = '0';
        this.element.style.transformOrigin = 'center';
        this.element.style.opacity = '0'; // Invisible by default
        
        // Add to the DOM
        document.body.appendChild(this.element);
    }

    startAnimation() {
        const animate = (currentTime) => {
            this.updateAnimation();
            this.animationId = requestAnimationFrame(animate);
        };

        this.animationId = requestAnimationFrame(animate);
    }

    updateAnimation() {
        // Update rotation - 2 degrees per frame at 60 FPS = 120 degrees per second
        this.rotation += 2;
        
        // Apply transformations
        this.element.style.transform = `rotate(${this.rotation}deg)`;
    }

    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    destroy() {
        this.stopAnimation();
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
    }

    // Method to show/hide the square
    show() {
        if (this.element) {
            this.element.style.opacity = '1';
        }
    }

    hide() {
        if (this.element) {
            this.element.style.opacity = '0';
        }
    }
}
