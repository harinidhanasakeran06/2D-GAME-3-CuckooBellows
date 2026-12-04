export class Timer {
    constructor(seconds) {
        this.time = seconds;
        this.running = false;
    }

    start() {
        this.running = true;
    }

    update(delta) {
        if (!this.running) return;

        this.time -= delta;

        if (this.time < 0) {
            this.time = 0;
        }
    }

    stop() {
        this.running = false;
    }

    reset(seconds = 120) {
        this.time = seconds;
    }
}