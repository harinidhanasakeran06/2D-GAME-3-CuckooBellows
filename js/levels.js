export class Levels {
    constructor() {
        this.currentLevel = 1;

        this.data = [
            {
                name: "Clockmaker Attic",
                target: 100,
                difficulty: "Easy"
            },
            {
                name: "The Twin Hearth",
                target: 200,
                difficulty: "Medium"
            },
            {
                name: "The Final Chime",
                target: 300,
                difficulty: "Hard"
            }
        ];
    }

    getCurrent() {
        return this.data[this.currentLevel - 1];
    }

    next() {
        if (this.currentLevel < this.data.length) {
            this.currentLevel++;
            return true;
        }

        return false;
    }
}