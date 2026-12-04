export class Cuckoo {
    constructor() {
        this.x = 750;
        this.y = 100;
        this.angle = 0;
        this.speed = 2;
        this.blocking = false;
    }

    update(delta) {
        this.angle += this.speed * delta;

        if (this.angle > Math.PI * 2) {
            this.angle = 0;
        }

        this.blocking =
            Math.abs(Math.sin(this.angle)) > 0.9;
    }

    draw(ctx) {
        ctx.save();

        ctx.translate(this.x, this.y);

        ctx.fillStyle = "#b67b37";
        ctx.fillRect(-35, -35, 70, 70);

        ctx.fillStyle = "#f4cf87";
        ctx.fillRect(-20, -20, 40, 30);

        ctx.fillStyle = "#3b2517";
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }
}