export class Hearth {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.temperature = 30;
        this.targetTemperature = 150;
        this.active = false;
    }

    update(pressure, delta) {
        if (pressure > 50) {
            this.temperature += 20 * delta;
        } else {
            this.temperature -= 5 * delta;
        }

        this.temperature = Math.max(
            0,
            Math.min(250, this.temperature)
        );

        this.active =
            this.temperature >= this.targetTemperature;
    }

    draw(ctx) {
        ctx.fillStyle = "#593626";
        ctx.fillRect(this.x, this.y, 100, 100);

        ctx.fillStyle = this.active ? "#ff6b1a" : "#777";
        ctx.beginPath();
        ctx.arc(this.x + 50, this.y + 65, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff";
        ctx.font = "13px Arial";
        ctx.fillText(
            `${Math.floor(this.temperature)}°C`,
            this.x + 25,
            this.y + 20
        );
    }
}