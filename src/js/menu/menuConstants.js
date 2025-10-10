// Shared constants for all menu components
export const MENU_CONSTANTS = {
    // Standard menu dimensions
    DIMENSIONS: { 
        width: '720px', 
        height: '480px' 
    },
    
    // Scoreboard specific dimensions
    SCOREBOARD_DIMENSIONS: { 
        width: '800px', 
        height: '600px' 
    },
    
    // Shadow effects
    SHADOWS: {
        TEXT: '1px 1px 0px #000',
        TITLE_BROWN: '2px 2px 0px #8B4513, 4px 4px 0px #654321',
        TITLE_GREEN: '2px 2px 0px #006400, 4px 4px 0px #654321',
        TITLE_RED: '2px 2px 0px #8B0000, 4px 4px 0px #654321'
    },
    
    // Base component classes
    BASE_CLASSES: {
        CONTAINER: 'p-4 relative flex flex-col transition-all duration-500 ease-in-out',
        OVERLAY: 'fixed inset-0 bg-gray-900 bg-opacity-90 flex items-center justify-center z-50 transition-all duration-500 ease-in-out',
        OPTION: 'p-3 border-2 transition-all duration-300 ease-in-out font-mono font-bold tracking-wide w-full text-center transform hover:scale-105'
    },
    
    // Color themes for different menu types
    THEMES: {
        MAIN: {
            MENU_CONTENT: 'bg-blue-800 border-4 border-blue-600 p-4 relative flex flex-col transition-all duration-500 ease-in-out',
            OPTION_DEFAULT: 'bg-blue-700 border-blue-500 text-blue-100 hover:bg-blue-600 hover:border-blue-400',
            OPTION_SELECTED: 'bg-green-600 border-green-400 text-white shadow-lg scale-105'
        },
        WIN: {
            MENU_CONTENT: 'bg-green-800 border-4 border-green-600 p-4 relative flex flex-col transition-all duration-500 ease-in-out',
            OPTION_DEFAULT: 'bg-green-700 border-green-500 text-green-100 hover:bg-yellow-600 hover:border-yellow-400 hover:text-white',
            OPTION_SELECTED: 'bg-yellow-600 border-yellow-400 text-white shadow-lg scale-105'
        },
        GAME_OVER: {
            MENU_CONTENT: 'bg-red-800 border-4 border-red-600 p-4 relative flex flex-col transition-all duration-500 ease-in-out',
            OPTION_DEFAULT: 'bg-red-700 border-red-500 text-red-100 hover:bg-yellow-600 hover:border-yellow-400 hover:text-white',
            OPTION_SELECTED: 'bg-yellow-600 border-yellow-400 text-white shadow-lg scale-105'
        },
        SCOREBOARD: {
            MENU_CONTENT: 'bg-green-800 border-4 border-green-600 p-6 relative flex flex-col transition-all duration-500 ease-in-out',
            TABLE: 'w-full border-collapse bg-green-700 border-2 border-green-500',
            HEADER: 'bg-green-600 text-green-100 font-mono font-bold text-lg p-3 border border-green-400',
            CELL: 'text-green-100 font-mono text-base p-3 border border-green-400 text-center',
            RANK: 'text-yellow-300 font-bold',
            NAV_BUTTON: 'bg-green-600 border-green-400 text-green-100 hover:bg-green-500 hover:border-green-300',
            CLOSE_BUTTON: 'bg-red-600 border-red-400 text-white hover:bg-red-500 hover:border-red-300'
        }
    },
    
    // Button base classes
    BUTTON_CLASSES: {
        BASE: 'px-4 py-2 border-2 transition-all duration-300 ease-in-out font-mono font-bold tracking-wide text-center transform hover:scale-105'
    },
    
    // Animation timings
    ANIMATIONS: {
        MENU_SHOW_DELAY: 600,
        OPTION_DELAY_BASE: 300,
        OPTION_DELAY_INCREMENT: 50
    }
};
