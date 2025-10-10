export const GAME_CONFIG = {
    // Performance
    TARGET_FPS: 60,
    FRAME_TIME: 1000 / 60,
    
    // Player settings
    PLAYER: {
        START_X: 2, // Start at first tile
        START_Y: 10, // Start at first tile
        SPEED: 100,
        SIZE: 24, // Match the map tile size
        INVULNERABLE_TIME: 2000,
        LIVES: 3,
    },
    
    DEBUG: {
        QUICK_WIN: false,
        WIN_AFTER_COLLECTS: 2,
    },
    //Map settings
    TILE_SIZE: 24,

    //Ghost settings
    GHOST:{
        SPEED: 90,
        FRIGHTENED_SPEED: 120,
        FRIGHTENED_DURATION: 6000,
        START_POSITIONS: [
            { gridX: 14, gridY: 7, image: './assets/Factory.webp' },
            { gridX: 15, gridY: 7, image: './assets/Oil.webp' },
            { gridX: 13, gridY: 7, image: './assets/Plastic.webp'},
            { gridX: 12, gridY: 7, image: './assets/Jet.webp' },
            { gridX: 12, gridY: 7, image: './assets/Fire.webp' },
            { gridX: 11, gridY: 7, image: './assets/Tank.webp' },

        ],
        STUCK_THRESHOLD: 3000,
       
    },

          //Ally ghosts settings
    ALLIES:{
        SPEED: 30,
        START_POSITIONS: [
            { gridX: 1, gridY: 1, image: './assets/Sun.webp' },
            { gridX: 28, gridY: 1, image: './assets/Recycle.webp' },
            { gridX: 28, gridY: 19, image: './assets/Water.webp'},
            { gridX: 1, gridY: 19, image: './assets/Wind.webp' },

        ],
       
    },
    
    SCORE : 10,
    POWERUP_TIME: 5000,
};
