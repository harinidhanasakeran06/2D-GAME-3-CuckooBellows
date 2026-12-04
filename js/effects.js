export class Effects {
    constructor() {
        this.flash = 0;
        this.shake = 0;
    }

    triggerFlash() {
        this.flash = 0.3;
    }

    triggerShake() {
        this.shake = 0.4;
    }

    update(delta) {
        this.flash = Math.max(0, this.flash - delta);
        this.shake = Math.max(0, this.shake - delta);
    }

    draw(ctx) {
        if (this.flash > 0) {
            ctx.fillStyle =
                `rgba(255,255,255,${this.flash})`;

            ctx.fillRect(0, 0, 900, 500);
        }
    }
}