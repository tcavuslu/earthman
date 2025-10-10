// src/js/systems/timer.js
export const timer = {
    init(game) {
        game._timer = {
            startTime: 0,
            totalGameTime: 0,
            pausedTime: 0,
            lastPauseTime: 0,
            isRunning: false,
            lastUpdate: 0,
            updateInterval: 100, // ms
        };
        this.updateDisplay(game);
    },

    reset(game) {
        if (!game._timer) this.init(game);
        game._timer.startTime = 0;
        game._timer.totalGameTime = 0;
        game._timer.pausedTime = 0;
        game._timer.lastPauseTime = 0;
        game._timer.isRunning = false;
        game._timer.lastUpdate = 0;
        this.updateDisplay(game);
        // keep backward-compat if other code reads totalGameTime
        game.totalGameTime = 0;
    },

    start(game) {
        if (!game._timer) this.init(game);
        const now = performance.now();
        game._timer.startTime = now;
        game._timer.totalGameTime = 0;
        game._timer.pausedTime = 0;
        game._timer.lastPauseTime = 0;
        game._timer.isRunning = true;
        game._timer.lastUpdate = now;
        game.totalGameTime = 0;
        this.updateDisplay(game);
    },

    pause(game) {
        if (!game._timer || !game._timer.isRunning) return;
        game._timer.isRunning = false;
        game._timer.lastPauseTime = performance.now();
    },

    resume(game) {
        if (!game._timer || game._timer.isRunning) return;
        const now = performance.now();
        if (game._timer.lastPauseTime > 0) {
            game._timer.pausedTime += now - game._timer.lastPauseTime;
            game._timer.lastPauseTime = 0;
        }
        game._timer.isRunning = true;
        game._timer.lastUpdate = now;
    },

    update(game, currentTime) {
        if (!game._timer || !game._timer.isRunning) return;
        if (currentTime - game._timer.lastUpdate < game._timer.updateInterval) return;

        const elapsed = (currentTime - game._timer.startTime) - game._timer.pausedTime;
        game._timer.totalGameTime = Math.max(0, elapsed);
        // keep backward-compat for code reading totalGameTime
        game.totalGameTime = game._timer.totalGameTime;

        this.updateDisplay(game);
        game._timer.lastUpdate = currentTime;
    },

    updateDisplay(game) {
        const el = document.getElementById('timer-display');
        if (!el) return;
        const totalMs = game?._timer?.totalGameTime ?? 0;
        const seconds = Math.floor(totalMs / 1000);
        const minutes = Math.floor(seconds / 60);
        const rem = seconds % 60;
        el.textContent = `${minutes.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
    }
};

