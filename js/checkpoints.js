export class Checkpoints {
    constructor() {
        this.currentCheckpoint = 1;
        this.completed = [];
    }

    save(level) {
        if (!this.completed.includes(level)) {
            this.completed.push(level);
        }

        this.currentCheckpoint = Math.max(
            this.currentCheckpoint,
            level + 1
        );
    }

    getCheckpoint() {
        return this.currentCheckpoint;
    }

    reset() {
        this.currentCheckpoint = 1;
        this.completed = [];
    }
}