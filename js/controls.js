export class Controls {
    constructor() {
        this.left = false;
        this.right = false;
        this.up = false;
        this.down = false;
        this.compress = false;

        this.bindEvents();
    }

    bindEvents() {
        document.addEventListener("keydown", (event) => {
            switch (event.code) {
                case "ArrowLeft":
                case "KeyA":
                    this.left = true;
                    break;

                case "ArrowRight":
                case "KeyD":
                    this.right = true;
                    break;

                case "ArrowUp":
                case "KeyW":
                    this.up = true;
                    break;

                case "ArrowDown":
                case "KeyS":
                    this.down = true;
                    break;

                case "Space":
                    this.compress = true;
                    event.preventDefault();
                    break;
            }
        });

        document.addEventListener("keyup", (event) => {
            switch (event.code) {
                case "ArrowLeft":
                case "KeyA":
                    this.left = false;
                    break;

                case "ArrowRight":
                case "KeyD":
                    this.right = false;
                    break;

                case "ArrowUp":
                case "KeyW":
                    this.up = false;
                    break;

                case "ArrowDown":
                case "KeyS":
                    this.down = false;
                    break;

                case "Space":
                    this.compress = false;
                    break;
            }
        });
    }
}