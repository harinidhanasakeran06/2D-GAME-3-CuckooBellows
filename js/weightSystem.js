export class WeightSystem {
    constructor() {
        this.weights = [
            { position: 0, target: 100 },
            { position: 0, target: 100 }
        ];

        this.synchronized = false;
    }

    update(delta) {
        this.weights.forEach(weight => {
            if (weight.position < weight.target) {
                weight.position += 20 * delta;
            }
        });

        this.synchronized = this.weights.every(
            weight => weight.position >= weight.target
        );
    }

    reset() {
        this.weights.forEach(weight => {
            weight.position = 0;
        });

        this.synchronized = false;
    }

    draw(ctx) {
        ctx.fillStyle = "#d6a34c";

        this.weights.forEach((weight, index) => {
            ctx.fillRect(
                600 + index * 90,
                150 + weight.position,
                30,
                40
            );
        });
    }
}