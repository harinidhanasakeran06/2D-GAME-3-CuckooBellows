import { Game } from "./game.js";
import { Menu } from "./menu.js";

const menu = new Menu();

document.addEventListener("DOMContentLoaded", () => {
    menu.show();

    document.getElementById("startBtn").addEventListener("click", () => {
        menu.hide();

        const game = new Game();
        game.start();
    });
});