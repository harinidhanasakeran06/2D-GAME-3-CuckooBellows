
(() => {
    "use strict";

    const $ = id => document.getElementById(id);
    const canvas = $("gameCanvas");

    if (!canvas) {
        console.error("Game canvas not found!");
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        console.error("Canvas context unavailable!");
        return;
    }

    const ids = [
        "overlay", "overlayTitle", "overlayText", "startBtn",
        "levelLabel", "timeText", "heat1", "heat2",
        "heatText1", "heatText2", "chimeText", "statusLine"
    ];

    const missing = ids.filter(id => !$(id));

    if (missing.length) {
        console.error("Missing HTML elements:", missing);
        return;
    }

    const W = canvas.width;
    const H = canvas.height;

    const ui = {
        overlay: $("overlay"),
        title: $("overlayTitle"),
        text: $("overlayText"),
        start: $("startBtn"),
        level: $("levelLabel"),
        time: $("timeText"),
        heat1: $("heat1"),
        heat2: $("heat2"),
        heatText1: $("heatText1"),
        heatText2: $("heatText2"),
        chimes: $("chimeText"),
        status: $("statusLine")
    };

    const levels = [
        {
            name: "LEVEL 1 · APPRENTICE",
            duration: 90,
            startHeat: 62,
            drain: 5,
            target: 75,
            weights: false
        },
        {
            name: "LEVEL 2 · CLOCKWORK FINALE",
            duration: 105,
            startHeat: 68,
            drain: 6.2,
            target: 85,
            weights: true
        }
    ];

    let levelIndex = 0;
    let state = "menu";
    let heat = [62, 62];
    let timeLeft = 90;
    let chimes = 0;
    let friction = "high";
    let pumpPulse = 0;
    let pendulum = 0;
    let weights = [];
    let sparks = [];
    let lastTime = 0;
    let elapsed = 0;
    let pumpCooldown = 0;
    let switchCooldown = 0;
    let audioCtx = null;

    function beginLevel(index) {
        levelIndex = index;

        const cfg = levels[index];

        heat = [cfg.startHeat, cfg.startHeat];
        timeLeft = cfg.duration;
        chimes = 0;
        friction = "high";
        pumpPulse = 0;
        pendulum = 0;
        elapsed = 0;
        pumpCooldown = 0;
        switchCooldown = 0;
        sparks = [];

        weights = cfg.weights ? [
            { x: 710, y: 190, r: 22, vx: -92, phase: 0 },
            { x: 900, y: 340, r: 19, vx: -120, phase: 2 }
        ] : [];

        state = "playing";

        ui.level.textContent = cfg.name;
        ui.overlay.classList.add("hidden");

        ui.status.textContent =
            "Keep both hearths above " + cfg.target + "%.";

        updateHUD();
    }

    function showOverlay(title, message, buttonText) {
        ui.title.textContent = title;
        ui.text.textContent = message;
        ui.start.textContent = buttonText;
        ui.overlay.classList.remove("hidden");
    }

    function tone(freq = 420, duration = 0.07, type = "sine") {
        try {
            audioCtx = audioCtx ||
                new (window.AudioContext || window.webkitAudioContext)();

            if (audioCtx.state === "suspended") {
                audioCtx.resume();
            }

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = type;
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0.055, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(
                0.001,
                audioCtx.currentTime + duration
            );

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + duration);

        } catch (error) {
            console.warn("Audio unavailable:", error);
        }
    }

    function pump() {
        if (state !== "playing" || pumpCooldown > 0) return;

        pumpCooldown = 0.22;
        pumpPulse = 1;
        chimes++;

        const boost = friction === "high" ? 13 : 9;

        heat[0] = Math.min(100, heat[0] + boost);
        heat[1] = Math.min(100, heat[1] + boost);

        for (let i = 0; i < 9; i++) {
            sparks.push({
                x: 480 + (Math.random() - 0.5) * 90,
                y: 365,
                r: 2 + Math.random() * 3,
                life: 0.5
            });
        }

        tone(520 + Math.random() * 100, 0.09, "triangle");

        ui.status.textContent =
            "Strong compression! The bellows feed both linked hearths.";

        updateHUD();
    }

    function toggleFriction() {
        if (state !== "playing" || switchCooldown > 0) return;

        friction = friction === "high" ? "zero" : "high";
        switchCooldown = 0.25;

        tone(friction === "high" ? 260 : 180, 0.12);

        ui.status.textContent =
            friction === "high"
                ? "HIGH FRICTION: the bellows grip firmly."
                : "ZERO FRICTION: the room is slick.";
    }

    function updateHUD() {
        ui.heat1.style.width = heat[0] + "%";
        ui.heat2.style.width = heat[1] + "%";

        ui.heatText1.textContent = Math.round(heat[0]) + "%";
        ui.heatText2.textContent = Math.round(heat[1]) + "%";

        ui.time.textContent = Math.max(0, Math.ceil(timeLeft));
        ui.chimes.textContent = chimes;
    }

    function update(dt) {
        if (state !== "playing") return;

        const cfg = levels[levelIndex];

        elapsed += dt;
        timeLeft -= dt;

        pendulum += dt * (friction === "high" ? 2.2 : 4.2);

        pumpCooldown = Math.max(0, pumpCooldown - dt);
        switchCooldown = Math.max(0, switchCooldown - dt);
        pumpPulse = Math.max(0, pumpPulse - dt * 3.8);

        const drain = cfg.drain * dt;

        heat[0] = Math.max(0, heat[0] - drain);
        heat[1] = Math.max(0, heat[1] - drain);

        weights.forEach(w => {
            const speed = Math.abs(w.vx) *
                (friction === "zero" ? 1.7 : 0.72);

            w.x -= speed * dt;

            w.y = 190 +
                Math.sin(elapsed * 2 + w.phase) * 75 +
                (w.phase > 1 ? 105 : 0);

            if (w.x < 275) {
                w.x = 940;
                w.phase += 1.7;
            }
        });

        sparks = sparks.filter(s => {
            s.life -= dt;
            s.y -= 35 * dt;
            return s.life > 0;
        });

        if (heat.some(v => v <= 0)) {
            state = "lost";

            showOverlay(
                "The Hearths Went Cold",
                "One of the forge fires cooled completely. Pump faster and try again.",
                "RETRY LEVEL"
            );

            tone(110, 0.35, "sawtooth");
            return;
        }

        if (timeLeft <= 0) {
            if (heat.every(v => v >= cfg.target)) {
                state = "won";

                if (levelIndex === 0) {
                    showOverlay(
                        "Level 1 Complete!",
                        "Both hearths stayed above the target. The finale is ready!",
                        "START LEVEL 2"
                    );
                } else {
                    showOverlay(
                        "Workshop Mastered!",
                        "You kept both hearths blazing. Excellent work!",
                        "PLAY AGAIN"
                    );
                }

                tone(780, 0.25, "triangle");

            } else {
                state = "lost";

                showOverlay(
                    "Time Ran Out",
                    "Both hearths must reach " + cfg.target +
                    "%. Pump more often and retry.",
                    "RETRY LEVEL"
                );

                tone(110, 0.35, "sawtooth");
            }
        }

        updateHUD();
    }

    function roundedRect(x, y, w, h, r, fill, stroke) {
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);

        if (fill) {
            ctx.fillStyle = fill;
            ctx.fill();
        }

        if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }

    function drawBackground() {
        const gradient = ctx.createLinearGradient(0, 0, 0, H);

        gradient.addColorStop(0, "#30243a");
        gradient.addColorStop(0.6, "#4b3040");
        gradient.addColorStop(1, "#241c2a");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = "#211a2a";
        ctx.fillRect(0, 0, W, 42);
        ctx.fillRect(0, 0, 30, H);
        ctx.fillRect(W - 30, 0, 30, H);

        ctx.strokeStyle = "#805a58";
        ctx.lineWidth = 5;

        for (let x = 80; x < W; x += 160) {
            ctx.beginPath();
            ctx.moveTo(x, 42);
            ctx.lineTo(x + 25, H);
            ctx.stroke();
        }

        ctx.strokeStyle = "#b17b55";
        ctx.lineWidth = 2;
        ctx.strokeRect(42, 55, W - 84, H - 90);

        ctx.strokeStyle = "#684451";
        ctx.lineWidth = 15;

        ctx.beginPath();
        ctx.moveTo(40, 110);
        ctx.lineTo(480, 38);
        ctx.lineTo(920, 110);
        ctx.stroke();

        ctx.fillStyle = "#d3a66d";
        ctx.font = "12px monospace";
        ctx.textAlign = "center";
        ctx.fillText("THE CLOCKMAKER'S ATTIC", 480, 80);

        ctx.fillStyle = "#302332";
        ctx.fillRect(35, 430, 890, 75);

        ctx.strokeStyle = "#745047";
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.moveTo(35, 430);
        ctx.lineTo(925, 430);
        ctx.stroke();

        for (let x = 50; x < 920; x += 70) {
            ctx.strokeStyle = "#4c3740";
            ctx.beginPath();
            ctx.moveTo(x, 435);
            ctx.lineTo(x + 18, 500);
            ctx.stroke();
        }
    }

    function drawHearth(x, label, value) {
        roundedRect(x - 70, 315, 140, 115, 12,
            "#342632", "#a16b55");

        roundedRect(x - 53, 340, 106, 76, 8,
            "#17131d", "#9b6d54");

        const flameH = 20 + value * 0.55;

        const gradient = ctx.createLinearGradient(
            0, 415, 0, 415 - flameH
        );

        gradient.addColorStop(0, "#ff5d32");
        gradient.addColorStop(0.55, "#ffb43f");
        gradient.addColorStop(1, "#fff0a1");

        ctx.fillStyle = gradient;

        ctx.beginPath();
        ctx.moveTo(x - 36, 415);

        ctx.quadraticCurveTo(
            x - 50, 385 - flameH * 0.2,
            x - 16, 415 - flameH
        );

        ctx.quadraticCurveTo(
            x, 390 - flameH * 0.25,
            x + 4, 415 - flameH * 0.85
        );

        ctx.quadraticCurveTo(x + 48, 390, x + 36, 415);

        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#f5d9aa";
        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";
        ctx.fillText(label, x, 300);

        ctx.fillStyle = "#e9bd79";
        ctx.font = "11px monospace";
        ctx.fillText(Math.round(value) + "% HEAT", x, 448);
    }

    function drawBellows() {
        const squash = pumpPulse * 18;

        ctx.strokeStyle = "#d0a16a";
        ctx.lineWidth = 8;

        ctx.beginPath();
        ctx.moveTo(480, 175);
        ctx.lineTo(480, 350);
        ctx.moveTo(425, 350);
        ctx.lineTo(535, 350);
        ctx.stroke();

        const angle = Math.sin(pendulum) * 0.42;

        ctx.save();
        ctx.translate(480, 180);
        ctx.rotate(angle);

        ctx.strokeStyle = "#e0b777";
        ctx.lineWidth = 7;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, 115);
        ctx.stroke();

        ctx.fillStyle = "#d98e4c";
        ctx.beginPath();
        ctx.arc(0, 128, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = "#f6d29a";
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.restore();

        ctx.fillStyle = "#9e5747";
        ctx.strokeStyle = "#e3b37a";
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.moveTo(430, 255 + squash);

        ctx.quadraticCurveTo(
            480, 220 + squash,
            530, 255 + squash
        );

        ctx.lineTo(518, 335);
        ctx.quadraticCurveTo(480, 352, 442, 335);
        ctx.closePath();

        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "#f2c98e";
        ctx.lineWidth = 3;

        for (let y = 270 + squash; y < 330; y += 15) {
            ctx.beginPath();
            ctx.moveTo(443, y);
            ctx.quadraticCurveTo(480, y + 12, 517, y);
            ctx.stroke();
        }

        ctx.fillStyle = "#f2d6a8";
        ctx.font = "bold 13px monospace";
        ctx.textAlign = "center";
        ctx.fillText("PUMP", 480, 390);

        ctx.strokeStyle = "#b77b57";
        ctx.lineWidth = 13;

        ctx.beginPath();
        ctx.moveTo(430, 315);
        ctx.lineTo(320, 315);
        ctx.lineTo(320, 335);

        ctx.moveTo(530, 315);
        ctx.lineTo(640, 315);
        ctx.lineTo(640, 335);

        ctx.stroke();

        ctx.strokeStyle = "#e6bd7c";
        ctx.lineWidth = 3;
        ctx.stroke();
    }

    function drawWeight(w) {
        ctx.save();
        ctx.translate(w.x, w.y);

        ctx.strokeStyle = "#d7ae74";
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.moveTo(0, -85);
        ctx.lineTo(0, -22);
        ctx.stroke();

        ctx.fillStyle = "#d9a04e";
        ctx.strokeStyle = "#ffe0a2";
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.arc(0, 0, w.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#69434b";
        ctx.font = "bold 15px serif";
        ctx.textAlign = "center";
        ctx.fillText("C", 0, 5);

        ctx.restore();
    }

    function draw() {
        drawBackground();

        roundedRect(55, 105, 185, 58, 9,
            "#2b2232", "#80606b");

        ctx.fillStyle =
            friction === "high" ? "#f0bb65" : "#79d9d0";

        ctx.font = "bold 13px monospace";
        ctx.textAlign = "left";

        ctx.fillText(
            "ROOM: " +
            (friction === "high" ? "HIGH FRICTION" : "ZERO FRICTION"),
            70, 129
        );

        ctx.fillStyle = "#c8b7c4";
        ctx.font = "10px monospace";
        ctx.fillText("SPACE TO SWITCH", 70, 147);

        drawHearth(250, "LEFT HEARTH", heat[0]);
        drawHearth(710, "RIGHT HEARTH", heat[1]);

        drawBellows();

        weights.forEach(drawWeight);

        sparks.forEach(s => {
            ctx.globalAlpha = Math.max(0, s.life * 2);
            ctx.fillStyle = "#ffd36c";

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();

            ctx.globalAlpha = 1;
        });

        ctx.strokeStyle = "#75d9cf88";
        ctx.setLineDash([7, 7]);
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(95, 470);
        ctx.lineTo(865, 470);
        ctx.stroke();

        ctx.setLineDash([]);

        if (state === "playing") {
            ctx.fillStyle = "#f1d7ac";
            ctx.font = "11px monospace";
            ctx.textAlign = "right";

            ctx.fillText(
                levelIndex === 0
                    ? "APPRENTICE WORKSHOP"
                    : "CUCKOO WEIGHTS ACTIVE",
                900, 120
            );

            ctx.fillText(
                "CHIME RHYTHM: " +
                (pumpCooldown > 0 ? "RECHARGING" : "READY"),
                900, 140
            );
        }
    }

    function loop(timestamp) {
        const dt = Math.min(
            (timestamp - lastTime) / 1000 || 0,
            0.04
        );

        lastTime = timestamp;

        update(dt);
        draw();

        requestAnimationFrame(loop);
    }

    function startButton() {
        if (state === "paused") {
            state = "playing";
            ui.overlay.classList.add("hidden");
            ui.status.textContent = "Back to work!";
            return;
        }

        if (state === "won" && levelIndex === 0) {
            beginLevel(1);
        } else if (state === "won" && levelIndex === 1) {
            beginLevel(0);
        } else {
            beginLevel(levelIndex);
        }
    }

    ui.start.addEventListener("click", startButton);
    canvas.addEventListener("click", pump);

    window.addEventListener("keydown", e => {
        if (["ArrowUp", " "].includes(e.key)) {
            e.preventDefault();
        }

        if (e.repeat) return;

        const key = e.key.toLowerCase();

        if (key === "w" || e.key === "ArrowUp") pump();
        if (e.key === " ") toggleFriction();
        if (key === "r") beginLevel(levelIndex);

        if (e.key === "Escape") {
            if (state === "playing") {
                state = "paused";

                showOverlay(
                    "Paused",
                    "The workshop is waiting. Resume when ready.",
                    "RESUME"
                );
            } else if (state === "paused") {
                state = "playing";
                ui.overlay.classList.add("hidden");
            }
        }
    });

    ui.level.textContent = levels[0].name;

    showOverlay(
        "Wake the Hearths",
        "Pump the bellows in rhythm, keep both forge fires alive, and guide the cuckoo weights past the route.",
        "START LEVEL 1"
    );

    requestAnimationFrame(loop);

})();
