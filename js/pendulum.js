export class Pendulum {
    constructor() {
        this.angle = 0;
        this.speed = 2;
        this.length = 120;
    }

    update(delta) {
        this.angle += this.speed * delta;

        if (this.angle > Math.PI * 2) {
            this.angle = 0;
        }
    }

    draw(ctx) {
        const pivotX = 650;
        const pivotY = 100;

        const x = pivotX +
            Math.sin(this.angle) * this.length;

        const y = pivotY +
            Math.cos(this.angle) * this.length;

        ctx.strokeStyle = "#d7a45e";
        ctx.lineWidth = 6;

        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = "#e6b75d";

        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
    }
}