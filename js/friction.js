export class Friction {
    constructor() {
        this.mode = "high";
        this.switchCooldown = 0;
    }

    switchMode() {
        if (this.switchCooldown > 0) return;

        this.mode =
            this.mode === "high" ? "zero" : "high";

        this.switchCooldown = 2;
    }

    update(delta) {
        this.switchCooldown = Math.max(
            0,
            this.switchCooldown - delta
        );
    }

    getMultiplier() {
        return this.mode === "high" ? 1 : 0.35;
    }

    draw(ctx) {
        ctx.fillStyle =
            this.mode === "high" ? "#c77b36" : "#56b8df";

        ctx.font = "18px Arial";

        ctx.fillText(
            `Friction: ${this.mode.toUpperCase()}`,
            20,
            30
        );
    }
}