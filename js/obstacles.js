export class Obstacles {
    constructor() {
        this.items = [
            {
                x: 480,
                y: 370,
                width: 45,
                height: 50
            },
            {
                x: 700,
                y: 370,
                width: 45,
                height: 50
            }
        ];
    }

    update(delta) {
        // Update obstacle movement here.
    }

    draw(ctx) {
        ctx.fillStyle = "#9c4934";

        this.items.forEach(obstacle => {
            ctx.fillRect(
                obstacle.x,
                obstacle.y,
                obstacle.width,
                obstacle.height
            );
        });
    }
}