import { Player } from "./player.js";
import { Controls } from "./controls.js";
import { Bellows } from "./bellows.js";
import { Pendulum } from "./pendulum.js";
import { Levels } from "./levels.js";
import { Obstacles } from "./obstacles.js";
import { Collision } from "./collision.js";
import { Scoring } from "./scoring.js";
import { Timer } from "./timer.js";
import { Particles } from "./particles.js";
import { Animations } from "./animations.js";
import { UI } from "./ui.js";
import { GameState } from "./gameState.js";

export class Game {
    constructor() {
        this.canvas = document.getElementById("gameCanvas");
        this.ctx = this.canvas.getContext("2d");

        this.player = new Player();
        this.controls = new Controls();
        this.bellows = new Bellows();
        this.pendulum = new Pendulum();
        this.levels = new Levels();
        this.obstacles = new Obstacles();
        this.collision = new Collision();
        this.scoring = new Scoring();
        this.timer = new Timer(120);
        this.particles = new Particles();
        this.animations = new Animations();
        this.ui = new UI();
        this.state = new GameState();

        this.running = false;
        this.animationId = null;
        this.lastTime = 0;
    }

    start() {
        this.canvas.width = 900;
        this.canvas.height = 500;

        this.running = true;
        this.state.start();
        this.timer.start();

        this.loop(0);
    }

    loop(time) {
        if (!this.running) return;

        const delta = Math.min((time - this.lastTime) / 1000, 0.05);
        this.lastTime = time;

        this.update(delta);
        this.draw();

        this.animationId = requestAnimationFrame(
            (nextTime) => this.loop(nextTime)
        );
    }

    update(delta) {
        if (this.state.status !== "playing") return;

        this.player.update(delta, this.controls);
        this.bellows.update(delta, this.controls);
        this.pendulum.update(delta);
        this.obstacles.update(delta);
        this.particles.update(delta);
        this.timer.update(delta);

        this.collision.check(this.player, this.obstacles);

        if (this.controls.compress) {
            this.scoring.add(1);
        }

        if (this.timer.time <= 0) {
            this.state.lose();
        }

        if (this.player.x >= 820) {
            this.state.win();
        }

        this.ui.update({
            score: this.scoring.score,
            time: this.timer.time,
            level: this.levels.currentLevel,
            pressure: this.bellows.pressure
        });
    }

    draw() {
        const ctx = this.ctx;

        ctx.clearRect(0, 0, 900, 500);

        this.drawBackground();

        this.bellows.draw(ctx);
        this.pendulum.draw(ctx);
        this.obstacles.draw(ctx);
        this.player.draw(ctx);
        this.particles.draw(ctx);

        this.animations.draw(ctx);
        this.ui.drawState(ctx, this.state);

        if (this.state.status !== "playing") {
            this.running = false;
        }
    }

    drawBackground() {
        const ctx = this.ctx;

        ctx.fillStyle = "#241b19";
        ctx.fillRect(0, 0, 900, 500);

        ctx.fillStyle = "#70452d";
        ctx.fillRect(0, 420, 900, 80);

        ctx.fillStyle = "#c08b4e";
        ctx.fillRect(0, 410, 900, 10);

        ctx.fillStyle = "#402c24";

        for (let x = 50; x < 900; x += 180) {
            ctx.fillRect(x, 80, 15, 330);
        }
    }
}