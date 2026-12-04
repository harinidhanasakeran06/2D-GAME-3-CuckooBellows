export class Menu {
    constructor() {
        this.element = document.getElementById("mainMenu");
    }

    show() {
        this.element.style.display = "flex";
    }

    hide() {
        this.element.style.display = "none";
    }
}