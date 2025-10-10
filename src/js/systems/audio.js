export const SOUND_LIST = {
    vomit: './assets/audio/vomit.mp3',
    trash: './assets/audio/trash.mp3',
    cough: './assets/audio/cough.mp3',
    fire: './assets/audio/fire.mp3',
    tank: './assets/audio/tank.mp3',
    star: './assets/audio/mario-star1.mp3',
    lose: './assets/audio/lose.mp3',
    win: './assets/audio/children-yay.mp3',
    taylor: './assets/audio/taylor.mp3',
};

export class AudioManager {
    constructor() {
        this.sounds = {};
        this.enabled = true;
        this.playingSounds = []; // Track currently playing sounds
    }

    async init() {
        for (const [name, src] of Object.entries(SOUND_LIST)) {
            await this.loadSound(name, src);
        }
    }

    async loadSound(name, path) {
        try {
            const audio = new Audio(path);
            audio.preload = 'auto';
            this.sounds[name] = audio;
            return new Promise((resolve, reject) => {
                audio.addEventListener('canplaythrough', resolve);
                audio.addEventListener('error', reject);
            });
        } catch (error) {
            console.warn(`Failed to load sound ${name}:`, error);
        }
    }

    playSound(name, volume = 1.0) {
        if (!this.enabled || !this.sounds[name]) return;

        try {
            const audio = this.sounds[name].cloneNode();
            audio.volume = volume;

            // Track this playing sound
            this.playingSounds.push(audio);

            // Remove from tracking when it ends
            audio.addEventListener('ended', () => {
                const index = this.playingSounds.indexOf(audio);
                if (index > -1) {
                    this.playingSounds.splice(index, 1);
                }
            });

            audio.play().catch(error => {
                console.warn(`Failed to play sound ${name}:`, error);
                // Remove from tracking if play failed
                const index = this.playingSounds.indexOf(audio);
                if (index > -1) {
                    this.playingSounds.splice(index, 1);
                }
            });
        } catch (error) {
            console.warn(`Error playing sound ${name}:`, error);
        }
    }

    pauseAll() {
        this.playingSounds.forEach(audio => {
            if (!audio.paused) {
                audio.pause();
            }
        });
    }

    resumeAll() {
        this.playingSounds.forEach(audio => {
            if (audio.paused) {
                audio.play().catch(error => {
                    console.warn('Failed to resume sound:', error);
                });
            }
        });
    }

    setEnabled(enabled) {
        this.enabled = enabled;
        if (!enabled) {
            this.pauseAll();
        }
    }

    isEnabled() {
        return this.enabled;
    }
}