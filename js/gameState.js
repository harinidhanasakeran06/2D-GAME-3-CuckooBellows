export class GameState {
    constructor() {
        this.status = "menu";
    }

    start() {
        this.status = "playing";
    }

    win() {
        this.status = "won";
    }

    lose() {
        this.status = "lost";
    }

    reset() {
        this.status = "menu";
    }
}