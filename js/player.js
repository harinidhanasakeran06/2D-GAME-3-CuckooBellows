export class Player {
    constructor() {
        this.x = 70;
        this.y = 350;
        this.width = 40;
        this.height = 60;

        this.speed = 180;
        this.color = "#e9b66f";
    }

    update(delta, controls) {
        if (controls.left) {
            this.x -= this.speed * delta;
        }

        if (controls.right) {
            this.x += this.speed * delta;
        }

        if (controls.up) {
            this.y -= this.speed * delta;
        }

        if (controls.down) {
            this.y += this.speed * delta;
        }

        this.x = Math.max(0, Math.min(860, this.x));
        this.y = Math.max(250, Math.min(350, this.y));
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);

        ctx.fillStyle = "#35231b";
        ctx.fillRect(this.x + 8, this.y + 12, 24, 18);

        ctx.fillStyle = "#f4d09a";
        ctx.fillRect(this.x + 10, this.y + 38, 8, 15);
        ctx.fillRect(this.x + 24, this.y + 38, 8, 15);
    }
}