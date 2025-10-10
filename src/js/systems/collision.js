// src/js/systems/collision.js
import { GAME_CONFIG } from '../config.js';
import { awardScore } from './scoreCollect.js';

export function handleCollisions(game){
    if (game.gameOver) return;

    const now = Date.now();

    // Ally collisions (power-up pickup)
    const canCollideWithAlly = !game.player.hasPowerUp &&
        (now - game.lastAllyCollisionTime) > game.allyCollisionCooldown;

    if (canCollideWithAlly) {
        game.allies.forEach((ally, index) => {
            if (!ally.hasBeenEaten && game.player.checkCollisionWithGhost(ally)) {
                handleAllyGhostCollision(game, ally, index);
                game.lastAllyCollisionTime = now;
            }
        });
    }

    // Enemy collisions (damage or eat if powered up)
    game.enemies.forEach((enemy, index) => {
        if (game.player.checkCollisionWithGhost(enemy)) {
            if (game.player.hasPowerUp) {
                handleEnemyGhostEaten(game, enemy, index);
            } else {
                playCollisionSound(game, enemy);
                const stillAlive = game.player.takeDamage();
                if (!stillAlive) game.handleGameOver();
            }
        }
    });
}

function handleAllyGhostCollision(game, ally, index){
    // Mark the ally as eaten (but don’t remove it)
    ally.setEaten();

    // Update flags
    game.alliesEatenThisCycle++;
    game.hasEatenAnyAlly = true;

    // Grey out remaining allies (not eaten)
    greyOutAllOtherAllies(game);

    // Grant power-up and frighten enemies
    game.player.activatePowerUp(GAME_CONFIG.POWERUP_TIME);
    game.enemies.forEach(enemy => enemy.setFrightened(GAME_CONFIG.POWERUP_TIME));
    game.showFrightenedTimer(GAME_CONFIG.POWERUP_TIME);

    // Sound
    game.audioManager.playSound('star', 0.9);
}

function handleEnemyGhostEaten(game, enemy, index){
    enemy.setEaten();
    game.enemies.splice(index, 1);
    awardScore(1000);
}

function greyOutAllOtherAllies(game){
    game.allies.forEach(ally => {
        if (!ally.hasBeenEaten && ally.element) {
            ally.applyGreyedOutEffect?.();
        }
    });
}

function playCollisionSound(game, enemy){
    const imagePath = enemy.baseImage || '';
    if (imagePath.includes('Oil.webp')) game.audioManager.playSound('vomit', 0.7);
    else if (imagePath.includes('Fire.webp')) game.audioManager.playSound('fire', 0.7);
    else if (imagePath.includes('Factory.webp')) game.audioManager.playSound('cough', 0.7);
    else if (imagePath.includes('Plastic.webp')) game.audioManager.playSound('trash', 0.5);
    else if (imagePath.includes('Tank.webp')) game.audioManager.playSound('tank', 0.7);
    else if (imagePath.includes('Jet.webp')) game.audioManager.playSound('taylor', 0.7);
}