export class Temperature {
    constructor() {
        this.current = 30;
        this.maximum = 250;
    }

    increase(amount) {
        this.current = Math.min(
            this.maximum,
            this.current + amount
        );
    }

    decrease(amount) {
        this.current = Math.max(
            0,
            this.current - amount
        );
    }

    isReady(target = 150) {
        return this.current >= target;
    }

    reset() {
        this.current = 30;
    }
}