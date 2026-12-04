export class Achievements {
    constructor() {
        this.items = {
            firstCompression: false,
            temperatureMaster: false,
            perfectTiming: false,
            finalHearth: false
        };
    }

    unlock(name) {
        if (name in this.items) {
            this.items[name] = true;
        }
    }

    getUnlocked() {
        return Object.keys(this.items).filter(
            key => this.items[key]
        );
    }
}