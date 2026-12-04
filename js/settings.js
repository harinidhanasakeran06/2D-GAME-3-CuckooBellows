export class Settings {
    constructor() {
        this.sound = true;
        this.music = true;
        this.difficulty = "Easy";
        this.volume = 0.7;
    }

    toggleSound() {
        this.sound = !this.sound;
    }

    toggleMusic() {
        this.music = !this.music;
    }

    setDifficulty(level) {
        this.difficulty = level;
    }

    setVolume(value) {
        this.volume = Math.max(0, Math.min(1, value));
    }
}