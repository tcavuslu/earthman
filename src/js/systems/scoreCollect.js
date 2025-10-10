import { GAME_CONFIG } from "../config.js";

let state = {
    total: 0,
    collected: 0,
    score: 0,
    originalMap: null, // Store original map state
};

function updateScoreUI() {
    const el = document.getElementById('score-display');
    if (el) el.textContent = String(state.score);
}



function clearTreeAt(row, col, map) {
    const container = document.getElementById('game-map');
    if (!container) return;
    const cols = map[0].length;
    const index = row * cols + col;
    const tile = container.children[index];
    if (!tile) return;
    tile.style.backgroundImage = '';
    tile.style.animation = '';
}

export function initCollectibles(map) {
    // Store original map state
    state.originalMap = map.map(row => [...row]); // Deep copy
    
    let total = 0;
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {
            if (map[row][col] === 0) total++;
        }
    }
    state.total = total;
    state.collected = 0;
    state.score = 0;
    updateScoreUI();
}

export function resetCollectibles(map) {
    // Reset map tiles back to original state
    if (state.originalMap) {
        for (let row = 0; row < map.length; row++) {
            for (let col = 0; col < map[row].length; col++) {
                map[row][col] = state.originalMap[row][col]; // Restore original value
            }
        }
    }

    // Reset state and re-render map
    state.collected = 0;
    state.score = 0;
    updateScoreUI();
}

export function tryCollect(map, gx, gy) {
    if (gy < 0 || gy >= map.length || gx < 0 || gx >= map[0].length) return false;
    if (map[gy][gx] !== 0) return false; //if it is not a path

    map[gy][gx] = 2;
    state.score += GAME_CONFIG.SCORE;
    updateScoreUI();
    state.collected += 1;

    clearTreeAt(gy, gx, map);

    if(GAME_CONFIG.DEBUG && GAME_CONFIG.DEBUG.QUICK_WIN){
        return state.collected >= (GAME_CONFIG.DEBUG.WIN_AFTER_COLLECTS)
    }

    return state.collected === state.total;
}

export function awardScore(points){
    state.score += points;
    updateScoreUI;
}