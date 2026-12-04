// ============================================
// G0585 - CUCKOO BELLOWS
// Complete Game Engine
// ============================================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ============================================
// GAME CONFIGURATION
// ============================================

const CONFIG = {
    width: 900,
    height: 500,
    totalLevels: 4,
    initialTime: 180,
    targetTemperature: 150,
    maxTemperature: 250
};

// ============================================
// GAME STATE
// ============================================

class GameState {
    constructor() {
        this.status = "menu";
        this.level = 1;
        this.score = 0;
        this.time = CONFIG.initialTime;
        this.completed = 0;
    }

    start() {
        this.status = "playing";
    }

    pause() {
        if (this.status === "playing") {
            this.status = "paused";
        } else if (this.status === "paused") {
            this.status = "playing";
        }
    }

    win() {
        this.status = "won";
    }

    lose() {
        this.status = "lost";
    }
}

// ============================================
// PLAYER
// ============================================

class Player {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = 70;
        this.y = 345;
        this.width = 38;
        this.height = 55;
        this.speed = 210;
        this.color = "#e9b66f";
        this.moving = false;
    }

    update(delta, controls, friction) {
        this.moving = false;

        const speed = this.speed * friction.getMultiplier();

        if (controls.left) {
            this.x -= speed * delta;
            this.moving = true;
        }

        if (controls.right) {
            this.x += speed * delta;
            this.moving = true;
        }

        if (controls.up) {
            this.y -= speed * delta;
            this.moving = true;
        }

        if (controls.down) {
            this.y += speed * delta;
            this.moving = true;
        }

        this.x = Math.max(10, Math.min(850, this.x));
        this.y = Math.max(230, Math.min(355, this.y));
    }

    draw(ctx) {
        // Shadow
        ctx.fillStyle = "#100b08";
        ctx.beginPath();
        ctx.ellipse(
            this.x + 20,
            this.y + 55,
            25,
            7,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Body
        ctx.fillStyle = this.color;
        ctx.fillRect(
            this.x + 5,
            this.y + 20,
            28,
            30
        );

        // Head
        ctx.fillStyle = "#efc18b";
        ctx.beginPath();
        ctx.arc(
            this.x + 19,
            this.y + 12,
            14,
            0,
            Math.PI * 2
        );
        ctx.fill();

        // Hair
        ctx.fillStyle = "#493020";
        ctx.fillRect(
            this.x + 7,
            this.y,
            25,
            7
        );

        // Eyes
        ctx.fillStyle = "#21150f";
        ctx.fillRect(this.x + 12, this.y + 10, 3, 3);
        ctx.fillRect(this.x + 23, this.y + 10, 3, 3);

        // Legs
        ctx.fillStyle = "#7e4a2a";
        ctx.fillRect(this.x + 8, this.y + 48, 9, 10);
        ctx.fillRect(this.x + 23, this.y + 48, 9, 10);
    }
}

// ============================================
// CONTROLS
// ============================================

class Controls {
    constructor() {
        this.left = false;
        this.right = false;
        this.up = false;
        this.down = false;
        this.compress = false;
        this.switchFriction = false;

        this.bind();
    }

    bind() {
        document.addEventListener("keydown", event => {
            if (
                ["ArrowLeft", "ArrowRight", "ArrowUp",
                 "ArrowDown", "Space"].includes(event.code)
            ) {
                event.preventDefault();
            }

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
                    break;

                case "KeyF":
                    if (!this.switchFriction) {
                        game.friction.switchMode();
                        game.sound.play(550);
                    }
                    this.switchFriction = true;
                    break;

                case "KeyP":
                    game.pause();
                    break;
            }
        });

        document.addEventListener("keyup", event => {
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

                case "KeyF":
                    this.switchFriction = false;
                    break;
            }
        });
    }

    reset() {
        this.left = false;
        this.right = false;
        this.up = false;
        this.down = false;
        this.compress = false;
        this.switchFriction = false;
    }
}

// ============================================
// BELLOWS SYSTEM
// ============================================

class Bellows {
    constructor() {
        this.pressure = 0;
        this.maximum = 100;
        this.rate = 42;
        this.releaseRate = 13;
    }

    update(delta, controls) {
        if (controls.compress) {
            this.pressure += this.rate * delta;
        } else {
            this.pressure -= this.releaseRate * delta;
        }

        this.pressure = Math.max(
            0,
            Math.min(this.maximum, this.pressure)
        );
    }

    draw(ctx) {
        // Base
        ctx.fillStyle = "#70452c";
        ctx.fillRect(290, 330, 125, 65);

        // Bellows body
        const height = 45 + this.pressure * 0.25;

        ctx.fillStyle = "#a85d36";
        ctx.fillRect(
            305,
            375 - height,
            95,
            height
        );

        // Bellows folds
        ctx.strokeStyle = "#e5a65e";
        ctx.lineWidth = 3;

        for (let i = 1; i <= 4; i++) {
            ctx.beginPath();
            ctx.moveTo(307, 375 - i * 10);
            ctx.lineTo(398, 375 - i * 10);
            ctx.stroke();
        }

        // Pressure indicator
        ctx.fillStyle = "#f8c56c";
        ctx.font = "bold 14px Arial";
        ctx.fillText(
            `AIR: ${Math.floor(this.pressure)}%`,
            300,
            305
        );

        // Air pipe
        ctx.fillStyle = "#aaa";
        ctx.fillRect(415, 345, 90, 10);
    }
}

// ============================================
// HEARTH / TEMPERATURE SYSTEM
// ============================================

class Hearth {
    constructor(x, target) {
        this.x = x;
        this.y = 335;
        this.temperature = 30;
        this.target = target;
        this.active = false;
    }

    update(delta, pressure) {
        if (pressure >= 30) {
            this.temperature += pressure * 0.12 * delta;
        } else {
            this.temperature -= 4 * delta;
        }

        this.temperature = Math.max(
            20,
            Math.min(CONFIG.maxTemperature, this.temperature)
        );

        this.active = this.temperature >= this.target;
    }

    draw(ctx) {
        ctx.fillStyle = "#65402b";
        ctx.fillRect(this.x, this.y, 100, 85);

        ctx.fillStyle = "#382018";
        ctx.fillRect(this.x + 12, this.y + 15, 76, 60);

        const glow = this.active ? "#ffbd42" : "#bd4825";

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.ellipse(
            this.x + 50,
            this.y + 59,
            29,
            18,
            0,
            0,
            Math.PI * 2
        );
        ctx.fill();

        ctx.fillStyle = "#fff0bc";
        ctx.font = "12px Arial";
        ctx.fillText(
            `${Math.floor(this.temperature)}°C`,
            this.x + 28,
            this.y + 12
        );

        if (this.active) {
            ctx.fillStyle = "#8ef0a0";
            ctx.fillText("READY", this.x + 32, this.y + 100);
        }
    }

    reset() {
        this.temperature = 30;
        this.active = false;
    }
}

// ============================================
// PENDULUM SYSTEM
// ============================================

class Pendulum {
    constructor() {
        this.angle = 0;
        this.speed = 2;
        this.length = 115;
        this.direction = 1;
    }

    update(delta) {
        this.angle += this.speed * delta * this.direction;

        if (this.angle > 0.65) {
            this.direction = -1;
        }

        if (this.angle < -0.65) {
            this.direction = 1;
        }
    }

    draw(ctx) {
        const pivotX = 680;
        const pivotY = 100;

        const ballX =
            pivotX + Math.sin(this.angle) * this.length;

        const ballY =
            pivotY + Math.cos(this.angle) * this.length;

        ctx.strokeStyle = "#d7a45e";
        ctx.lineWidth = 6;

        ctx.beginPath();
        ctx.moveTo(pivotX, pivotY);
        ctx.lineTo(ballX, ballY);
        ctx.stroke();

        ctx.fillStyle = "#e6b75d";
        ctx.beginPath();
        ctx.arc(ballX, ballY, 22, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#704321";
        ctx.beginPath();
        ctx.arc(ballX, ballY, 10, 0, Math.PI * 2);
        ctx.fill();
    }
}

// ============================================
// CUCKOO SYSTEM
// ============================================

class Cuckoo {
    constructor() {
        this.angle = 0;
        this.open = false;
        this.blocking = false;
    }

    update(delta) {
        this.angle += delta * 2;

        this.open = Math.sin(this.angle) > 0.7;
        this.blocking = Math.cos(this.angle) > 0.85;
    }

    draw(ctx) {
        ctx.fillStyle = "#8a572d";
        ctx.fillRect(745, 75, 100, 115);

        ctx.fillStyle = "#e0ac61";
        ctx.fillRect(760, 90, 70, 55);

        ctx.fillStyle = "#2b1c13";
        ctx.fillRect(775, 105, 40, 30);

        if (this.open) {
            ctx.fillStyle = "#d4a15b";
            ctx.beginPath();
            ctx.arc(795, 115, 16, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#21150f";
            ctx.fillRect(790, 120, 10, 4);
        }

        ctx.fillStyle = "#e8b15e";
        ctx.font = "12px Arial";
        ctx.fillText(
            this.blocking ? "WEIGHT BLOCKED" : "WEIGHT MOVING",
            735,
            205
        );
    }
}

// ============================================
// FRICTION SYSTEM
// ============================================

class Friction {
    constructor() {
        this.mode = "high";
        this.cooldown = 0;
    }

    switchMode() {
        if (this.cooldown > 0) return;

        this.mode =
            this.mode === "high" ? "zero" : "high";

        this.cooldown = 1.5;
    }

    update(delta) {
        this.cooldown = Math.max(
            0,
            this.cooldown - delta
        );
    }

    getMultiplier() {
        return this.mode === "high" ? 1 : 1.7;
    }

    draw(ctx) {
        ctx.fillStyle =
            this.mode === "high" ? "#e9a34c" : "#65c9e7";

        ctx.font = "bold 17px Arial";
        ctx.fillText(
            `${this.mode.toUpperCase()} FRICTION`,
            25,
            35
        );
    }
}

// ============================================
// WEIGHT SYSTEM
// ============================================

class WeightSystem {
    constructor() {
        this.weights = [0, 0];
        this.target = 100;
    }

    update(delta, pressure) {
        if (pressure >= 40) {
            this.weights = this.weights.map(value =>
                Math.min(this.target, value + 12 * delta)
            );
        }

        if (pressure < 10) {
            this.weights = this.weights.map(value =>
                Math.max(0, value - 3 * delta)
            );
        }
    }

    isSynchronized() {
        return this.weights.every(
            value => value >= this.target
        );
    }

    draw(ctx) {
        this.weights.forEach((value, index) => {
            const x = 570 + index * 85;

            ctx.strokeStyle = "#d6a45f";
            ctx.lineWidth = 4;

            ctx.beginPath();
            ctx.moveTo(x + 15, 180);
            ctx.lineTo(x + 15, 180 + value);
            ctx.stroke();

            ctx.fillStyle = "#ba833f";
            ctx.fillRect(
                x,
                180 + value,
                30,
                35
            );
        });
    }

    reset() {
        this.weights = [0, 0];
    }
}

// ============================================
// OBSTACLES
// ============================================

class Obstacles {
    constructor() {
        this.items = [];
        this.create();
    }

    create() {
        this.items = [
            { x: 470, y: 370, width: 42, height: 50 },
            { x: 570, y: 370, width: 42, height: 50 }
        ];
    }

    draw(ctx) {
        this.items.forEach(item => {
            ctx.fillStyle = "#984c32";
            ctx.fillRect(
                item.x,
                item.y,
                item.width,
                item.height
            );

            ctx.fillStyle = "#d28b4c";
            ctx.fillRect(
                item.x + 7,
                item.y + 8,
                item.width - 14,
                8
            );
        });
    }

    reset() {
        this.create();
    }
}

// ============================================
// COLLISION DETECTION
// ============================================

class Collision {
    check(player, obstacles) {
        for (const obstacle of obstacles.items) {
            const hit =
                player.x < obstacle.x + obstacle.width &&
                player.x + player.width > obstacle.x &&
                player.y < obstacle.y + obstacle.height &&
                player.y + player.height > obstacle.y;

            if (hit) {
                return obstacle;
            }
        }

        return null;
    }
}

// ============================================
// PARTICLE EFFECTS
// ============================================

class Particles {
    constructor() {
        this.items = [];
    }

    create(x, y, count = 12) {
        for (let i = 0; i < count; i++) {
            this.items.push({
                x,
                y,
                vx: (Math.random() - 0.5) * 130,
                vy: (Math.random() - 0.5) * 130,
                life: 1,
                size: Math.random() * 5 + 2
            });
        }
    }

    update(delta) {
        this.items.forEach(p => {
            p.x += p.vx * delta;
            p.y += p.vy * delta;
            p.life -= delta;
        });

        this.items = this.items.filter(
            p => p.life > 0
        );
    }

    draw(ctx) {
        this.items.forEach(p => {
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = "#ffbd59";

            ctx.fillRect(
                p.x,
                p.y,
                p.size,
                p.size
            );
        });

        ctx.globalAlpha = 1;
    }
}

// ============================================
// SOUND SYSTEM
// ============================================

class Sound {
    constructor() {
        this.enabled = true;
        this.audio = null;
    }

    play(frequency = 440, duration = 0.15) {
        if (!this.enabled) return;

        try {
            if (!this.audio) {
                this.audio = new (
                    window.AudioContext ||
                    window.webkitAudioContext
                )();
            }

            if (this.audio.state === "suspended") {
                this.audio.resume();
            }

            const oscillator = this.audio.createOscillator();
            const gain = this.audio.createGain();

            oscillator.type = "sine";
            oscillator.frequency.value = frequency;

            gain.gain.setValueAtTime(
                0.08,
                this.audio.currentTime
            );

            gain.gain.exponentialRampToValueAtTime(
                0.001,
                this.audio.currentTime + duration
            );

            oscillator.connect(gain);
            gain.connect(this.audio.destination);

            oscillator.start();
            oscillator.stop(
                this.audio.currentTime + duration
            );
        } catch (error) {
            console.warn("Sound unavailable", error);
        }
    }

    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
}

// ============================================
// LEVEL MANAGER
// ============================================

class Levels {
    constructor() {
        this.rooms = [
            "Clockmaker Attic",
            "Twin Hearth Room",
            "Pendulum Chamber",
            "Final Workshop"
        ];

        this.current = 1;
    }

    getName() {
        return this.rooms[this.current - 1];
    }

    next() {
        if (this.current < this.rooms.length) {
            this.current++;
            return true;
        }

        return false;
    }

    reset() {
        this.current = 1;
    }
}

// ============================================
// TIMER
// ============================================

class Timer {
    constructor(seconds) {
        this.time = seconds;
        this.running = false;
    }

    start() {
        this.running = true;
    }

    stop() {
        this.running = false;
    }

    update(delta) {
        if (!this.running) return;

        this.time = Math.max(0, this.time - delta);
    }

    reset(seconds) {
        this.time = seconds;
    }
}

// ============================================
// SCORING
// ============================================

class Scoring {
    constructor() {
        this.score = 0;
    }

    add(points) {
        this.score += points;
    }

    reset() {
        this.score = 0;
    }
}

// ============================================
// SAVE SYSTEM
// ============================================

class SaveSystem {
    save(score, level) {
        try {
            localStorage.setItem(
                "cuckooBellowsSave",
                JSON.stringify({ score, level })
            );
        } catch (error) {
            console.warn("Save unavailable", error);
        }
    }

    load() {
        try {
            return JSON.parse(
                localStorage.getItem("cuckooBellowsSave")
            );
        } catch {
            return null;
        }
    }
}

// ============================================
// MAIN GAME
// ============================================

class Game {
    constructor() {
        this.state = new GameState();
        this.player = new Player();
        this.controls = new Controls();
        this.bellows = new Bellows();
        this.hearths = [
            new Hearth(110, 150),
            new Hearth(700, 150)
        ];

        this.pendulum = new Pendulum();
        this.cuckoo = new Cuckoo();
        this.friction = new Friction();
        this.weights = new WeightSystem();
        this.obstacles = new Obstacles();
        this.collision = new Collision();
        this.particles = new Particles();
        this.sound = new Sound();
        this.levels = new Levels();
        this.timer = new Timer(CONFIG.initialTime);
        this.scoring = new Scoring();
        this.saveSystem = new SaveSystem();

        this.lastTime = 0;
        this.animationId = null;
        this.lastPressureScore = 0;

        this.bindButtons();
    }

    bindButtons() {
        document.getElementById("startBtn").onclick = () => {
            this.start();
        };

        document.getElementById("pauseBtn").onclick = () => {
            this.pause();
        };

        document.getElementById("restartBtn").onclick = () => {
            this.restart();
        };

        document.getElementById("soundBtn").onclick = () => {
            const enabled = this.sound.toggle();

            document.getElementById("soundBtn").textContent =
                enabled ? "SOUND: ON" : "SOUND: OFF";
        };

        document.getElementById("continueBtn").onclick = () => {
            this.restart();
        };
    }

    start() {
        cancelAnimationFrame(this.animationId);

        document.getElementById("mainMenu")
            .classList.add("hidden");

        document.getElementById("messageOverlay")
            .classList.add("hidden");

        this.state.start();
        this.timer.start();

        this.lastTime = performance.now();

        this.sound.play(650);

        this.animationId = requestAnimationFrame(
            time => this.loop(time)
        );
    }

    pause() {
        if (
            this.state.status !== "playing" &&
            this.state.status !== "paused"
        ) return;

        this.state.pause();

        if (this.state.status === "paused") {
            cancelAnimationFrame(this.animationId);
            this.showMessage(
                "GAME PAUSED",
                "Your workshop is waiting. Press P or PAUSE to continue.",
                "RESUME"
            );

            document.getElementById("continueBtn").onclick = () => {
                document.getElementById("messageOverlay")
                    .classList.add("hidden");

                this.state.pause();
                this.lastTime = performance.now();

                this.animationId = requestAnimationFrame(
                    time => this.loop(time)
                );
            };
        } else {
            document.getElementById("messageOverlay")
                .classList.add("hidden");

            this.lastTime = performance.now();

            this.animationId = requestAnimationFrame(
                time => this.loop(time)
            );
        }
    }

    restart() {
        cancelAnimationFrame(this.animationId);

        this.state = new GameState();
        this.player.reset();
        this.controls.reset();
        this.bellows = new Bellows();
        this.hearths.forEach(hearth => hearth.reset());
        this.weights.reset();
        this.obstacles.reset();
        this.particles = new Particles();
        this.levels.reset();
        this.friction = new Friction();
        this.timer.reset(CONFIG.initialTime);
        this.scoring.reset();
        this.lastPressureScore = 0;

        document.getElementById("messageOverlay")
            .classList.add("hidden");

        this.start();
    }

    loop(time) {
        if (this.state.status !== "playing") return;

        const delta = Math.min(
            (time - this.lastTime) / 1000,
            0.05
        );

        this.lastTime = time;

        this.update(delta);
        this.draw();
        this.updateHUD();

        if (this.state.status === "playing") {
            this.animationId = requestAnimationFrame(
                nextTime => this.loop(nextTime)
            );
        }
    }

    update(delta) {
        this.player.update(
            delta,
            this.controls,
            this.friction
        );

        this.bellows.update(delta, this.controls);

        this.hearths.forEach(hearth => {
            hearth.update(delta, this.bellows.pressure);
        });

        this.pendulum.update(delta);
        this.cuckoo.update(delta);
        this.friction.update(delta);
        this.weights.update(delta, this.bellows.pressure);
        this.particles.update(delta);
        this.timer.update(delta);

        if (this.controls.compress) {
            this.particles.create(350, 330, 1);

            if (this.bellows.pressure > 50 &&
                this.bellows.pressure - this.lastPressureScore >= 10) {
                this.scoring.add(1);
                this.lastPressureScore = this.bellows.pressure;
            }
        } else {
            this.lastPressureScore = 0;
        }

        const hit = this.collision.check(
            this.player,
            this.obstacles
        );

        if (hit) {
            this.player.x = Math.max(
                10,
                hit.x - this.player.width
            );

            this.scoring.score = Math.max(
                0,
                this.scoring.score - 2
            );
        }

        this.checkProgress();

        if (this.timer.time <= 0) {
            this.endGame(false);
        }
    }

    checkProgress() {
        const readyHearths = this.hearths.every(
            hearth => hearth.active
        );

        const weightsReady = this.weights.isSynchronized();

        const reachedFinish = this.player.x >= 820;

        if (
            readyHearths &&
            weightsReady &&
            !this.cuckoo.blocking &&
            reachedFinish
        ) {
            this.completeLevel();
        }
    }

    completeLevel() {
        this.scoring.add(100);
        this.state.completed++;

        this.sound.play(850);
        this.particles.create(450, 200, 35);

        this.saveSystem.save(
            this.scoring.score,
            this.levels.current
        );

        if (this.levels.next()) {
            this.state.level = this.levels.current;
            this.prepareNextLevel();
        } else {
            this.endGame(true);
        }
    }

    prepareNextLevel() {
        this.player.reset();
        this.bellows = new Bellows();

        this.hearths.forEach((hearth, index) => {
            hearth.reset();
            hearth.target = 150 + (this.levels.current - 1) * 20;
        });

        this.weights.reset();
        this.friction = new Friction();
        this.obstacles.reset();

        this.timer.time = Math.max(60, this.timer.time);
    }

    endGame(won) {
        this.state.status = won ? "won" : "lost";
        this.timer.stop();

        this.sound.play(won ? 900 : 180, 0.5);

        this.showMessage(
            won ? "🏆 VICTORY!" : "GAME OVER",
            won
                ? "You mastered the clockmaker's workshop!"
                : "The workshop challenge has ended.",
            "PLAY AGAIN"
        );

        document.getElementById("finalScore").textContent =
            this.scoring.score;
    }

    showMessage(title, message, buttonText) {
        document.getElementById("messageTitle").textContent =
            title;

        document.getElementById("messageText").textContent =
            message;

        document.getElementById("continueBtn").textContent =
            buttonText;

        document.getElementById("messageOverlay")
            .classList.remove("hidden");
    }

    updateHUD() {
        document.getElementById("score").textContent =
            this.scoring.score;

        document.getElementById("time").textContent =
            Math.ceil(this.timer.time);

        document.getElementById("level").textContent =
            this.levels.current;

        document.getElementById("pressure").textContent =
            Math.floor(this.bellows.pressure) + "%";

        const averageTemperature =
            this.hearths.reduce(
                (total, hearth) => total + hearth.temperature,
                0
            ) / this.hearths.length;

        document.getElementById("temperature").textContent =
            Math.floor(averageTemperature) + "°C";

        document.getElementById("pressureBar").style.width =
            this.bellows.pressure + "%";

        document.getElementById("temperatureBar").style.width =
            Math.min(
                100,
                averageTemperature / CONFIG.maxTemperature * 100
            ) + "%";

        document.getElementById("roomName").textContent =
            this.levels.getName();

        document.getElementById("frictionMode").textContent =
            this.friction.mode.toUpperCase() + " FRICTION";
    }

    drawBackground() {
        const gradient = ctx.createLinearGradient(
            0, 0, 0, 500
        );

        gradient.addColorStop(0, "#302019");
        gradient.addColorStop(1, "#17100b");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 900, 500);

        // Wall beams
        ctx.fillStyle = "#563722";

        for (let x = 40; x < 900; x += 180) {
            ctx.fillRect(x, 65, 12, 345);
        }

        // Floor
        ctx.fillStyle = "#85552f";
        ctx.fillRect(0, 420, 900, 80);

        ctx.fillStyle = "#c38a48";
        ctx.fillRect(0, 410, 900, 10);

        // Window
        ctx.fillStyle = "#183441";
        ctx.fillRect(75, 95, 125, 100);

        ctx.strokeStyle = "#bd884c";
        ctx.lineWidth = 7;
        ctx.strokeRect(75, 95, 125, 100);

        ctx.beginPath();
        ctx.moveTo(137, 95);
        ctx.lineTo(137, 195);
        ctx.moveTo(75, 145);
        ctx.lineTo(200, 145);
        ctx.stroke();
    }

    draw() {
        ctx.clearRect(0, 0, 900, 500);

        this.drawBackground();

        this.friction.draw(ctx);
        this.bellows.draw(ctx);

        this.hearths.forEach(hearth => {
            hearth.draw(ctx);
        });

        this.pendulum.draw(ctx);
        this.weights.draw(ctx);
        this.cuckoo.draw(ctx);
        this.obstacles.draw(ctx);
        this.player.draw(ctx);
        this.particles.draw(ctx);

        this.drawFinish();
    }

    drawFinish() {
        ctx.fillStyle = "#d6a34c";
        ctx.fillRect(850, 280, 12, 130);

        ctx.fillStyle = "#fff0bc";
        ctx.font = "bold 15px Arial";
        ctx.fillText("FINISH", 830, 260);
    }
}

// ============================================
// INITIALIZE GAME
// ============================================

const game = new Game();

window.addEventListener("beforeunload", () => {
    cancelAnimationFrame(game.animationId);
});