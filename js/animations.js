export class Animations {
    constructor() {
        this.frame = 0;
    }

    draw(ctx) {
        this.frame += 0.02;

        const glow = Math.abs(Math.sin(this.frame));

        ctx.fillStyle = `rgba(255, 160, 50, ${glow * 0.15})`;

        ctx.beginPath();
        ctx.arc(550, 350, 35 + glow * 10, 0, Math.PI * 2);
        ctx.fill();
    }
}