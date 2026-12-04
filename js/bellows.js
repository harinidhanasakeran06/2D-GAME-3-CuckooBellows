export class Bellows {
    constructor() {
        this.pressure = 0;
        this.maxPressure = 100;
        this.rate = 35;
    }

    update(delta, controls) {
        if (controls.compress) {
            this.pressure += this.rate * delta;
        } else {
            this.pressure -= 15 * delta;
        }

        this.pressure = Math.max(
            0,
            Math.min(this.maxPressure, this.pressure)
        );
    }

    draw(ctx) {
        ctx.fillStyle = "#68402d";
        ctx.fillRect(300, 300, 110, 100);

        ctx.fillStyle = "#c88a4d";
        ctx.fillRect(
            310,
            310,
            90,
            80 - this.pressure * 0.3
        );

        ctx.fillStyle = "#ddd";
        ctx.fillRect(300, 275, 110, 8);

        ctx.fillStyle = "#4b4b4b";
        ctx.fillRect(410, 340, 100, 12);

        ctx.fillStyle = "#f5a623";
        ctx.fillRect(
            510,
            330,
            this.pressure * 0.7,
            25
        );
    }
}