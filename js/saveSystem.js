export class SaveSystem {
    save(data) {
        localStorage.setItem(
            "cuckooBellowsSave",
            JSON.stringify(data)
        );
    }

    load() {
        const saved = localStorage.getItem(
            "cuckooBellowsSave"
        );

        return saved ? JSON.parse(saved) : null;
    }

    clear() {
        localStorage.removeItem("cuckooBellowsSave");
    }
}