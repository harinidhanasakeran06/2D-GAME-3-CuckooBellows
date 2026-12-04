export class Particles {
    constructor() {
        this.items = [];
    }

    create(x, y) {
        for (let i = 0; i < 10; i++) {
            this.items.push({
                x,
                y,
                vx: (Math.random() - 0.5) * 100,
                vy: (Math.random() - 0.5) * 100,
                life: 1
            });
        }
    }

    update(delta) {
        this.items.forEach(particle => {
            particle.x += particle.vx * delta;
            particle.y += particle.vy * delta;
            particle.life -= delta;
        });

        this.items = this.items.filter(
            particle => particle.life > 0
        );
    }

    draw(ctx) {
        this.items.forEach(particle => {
            ctx.globalAlpha = Math.max(0, particle.life);
            ctx.fillStyle = "#f4bd55";

            ctx.fillRect(
                particle.x,
                particle.y,
                5,
                5
            );
        });

        ctx.globalAlpha = 1;
    }
}