import { GAME_CONFIG } from "./config.js";

export const map = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 0, 0, 3, 3, 3, 0, 0, 3, 3, 0, 0, 3, 0, 3, 0, 3, 3, 3, 3, 0, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 3, 0, 0, 0, 0, 3, 2, 2, 3, 0, 3, 0, 3, 0, 3, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 0, 3, 3, 0, 0, 3, 3, 3, 3, 0, 3, 0, 3, 0, 3, 3, 3, 0, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 3, 0, 0, 3, 0, 3, 0, 3, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 3, 3, 3, 0, 0, 3, 0, 0, 3, 0, 0, 3, 0, 0, 3, 3, 3, 3, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 0, 0, 1, 0, 3, 3, 3, 0, 3, 0, 3, 0, 3, 3, 3, 3, 0, 1, 0, 0, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 3, 0, 0, 3, 0, 3, 0, 3, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1],
    [0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 3, 3, 3, 0, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 3, 0, 0, 3, 0, 3, 0, 3, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 0, 0, 1, 0, 0, 3, 0, 0, 3, 0, 3, 0, 3, 3, 3, 3, 0, 1, 0, 0, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 3, 3, 3, 0, 3, 0, 0, 0, 0, 3, 3, 0, 0, 3, 0, 0, 3, 0, 3, 3, 3, 3, 0, 3, 3, 3, 0, 1],
    [1, 0, 3, 2, 3, 0, 3, 0, 0, 0, 3, 2, 2, 3, 0, 3, 3, 0, 3, 0, 3, 0, 0, 0, 0, 0, 3, 0, 0, 1],
    [1, 0, 3, 3, 3, 0, 3, 0, 0, 0, 3, 3, 3, 3, 0, 3, 0, 3, 3, 0, 3, 3, 3, 0, 0, 0, 3, 0, 0, 1],
    [1, 0, 3, 0, 0, 0, 3, 0, 0, 0, 3, 0, 0, 3, 0, 3, 0, 0, 3, 0, 3, 0, 0, 0, 0, 0, 3, 0, 0, 1],
    [1, 0, 3, 0, 0, 0, 3, 3, 3, 0, 3, 0, 0, 3, 0, 3, 0, 0, 3, 0, 3, 3, 3, 3, 0, 0, 3, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];


export function renderMap() {
    const gameMapElement = document.getElementById('game-map');

    if (!gameMapElement) {
        console.error('Game map element not found');
        return;
    }

    // Clear any existing content
    gameMapElement.innerHTML = '';

    // Set the map container to use CSS Grid properly
    gameMapElement.style.display = 'grid';
    gameMapElement.style.gridTemplateColumns = 'repeat(30, 24px)';
    gameMapElement.style.gap = '0';
    gameMapElement.style.position = 'relative'; // Needed for absolute positioning of tunnel blocks

    map.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
            const div = document.createElement('div');
            div.className = `w-6 h-6 ${cell === 1 ? 'bg-blue-600' : 'bg-black'}`;

            // Add brick background for walls (cell === 1)
            if (cell === 1) {
                div.style.backgroundImage = 'url(assets/bricks.webp)';
                div.style.backgroundSize = 'cover';
                div.style.backgroundRepeat = 'no-repeat';
                div.style.backgroundPosition = 'center';
            }
            // Add oak leaves background for walls with number 3
            else if (cell === 3) {
                div.style.backgroundImage = 'url(assets/oak_leaves.webp)';
                div.style.backgroundSize = '24px 24px';
                div.style.backgroundRepeat = 'no-repeat';
                div.style.backgroundPosition = 'center';
            }
            div.style.gridColumn = colIndex + 1;
            div.style.gridRow = rowIndex + 1;

            // Add tree image only on walkable tiles with leaves (0 blocks)
            if (cell === 0) {
                div.style.backgroundImage = 'url(assets/tree.webp)';
                div.style.backgroundSize = '8px 8px';
                div.style.backgroundRepeat = 'no-repeat';
                div.style.backgroundPosition = 'center';
               
            }
           

            gameMapElement.appendChild(div);
        });
    });

    // Add extra blocks on left and right of tunnel row (row 10, index 11) to hide player transition
    const tunnelRowIndex = 10; // Row 10 is at index 11 (0-based)

    // Left side block - position it absolutely outside the grid
    const leftBlock = document.createElement('div');
    leftBlock.className = 'w-6 h-6 bg-gray-900';
    leftBlock.style.position = 'absolute';
    leftBlock.style.left = '-24px';
    leftBlock.style.top = `${tunnelRowIndex * GAME_CONFIG.TILE_SIZE}px`;
    leftBlock.style.zIndex = '15';
    gameMapElement.appendChild(leftBlock);

    // Right side block - position it absolutely outside the grid
    const rightBlock = document.createElement('div');
    rightBlock.className = 'w-6 h-6 bg-gray-900';
    rightBlock.style.position = 'absolute';
    rightBlock.style.right = '-24px';
    rightBlock.style.top = `${tunnelRowIndex * GAME_CONFIG.TILE_SIZE}px`;
    rightBlock.style.zIndex = '15';
    gameMapElement.appendChild(rightBlock);
}