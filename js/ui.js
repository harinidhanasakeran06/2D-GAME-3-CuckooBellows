export class UI {
    update(data) {
        document.getElementById("score").textContent =
            Math.floor(data.score);

        document.getElementById("time").textContent =
            Math.ceil(data.time);

        document.getElementById("level").textContent =
            data.level;

        document.getElementById("pressure").textContent =
            Math.floor(data.pressure);
    }

    drawState(ctx, state) {
        if (state.status === "playing") return;

        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(0, 0, 900, 500);

        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.font = "bold 48px Arial";

        ctx.fillText(
            state.status === "won"
                ? "VICTORY!"
                : "GAME OVER",
            450,
            230
        );

        ctx.font = "20px Arial";

        ctx.fillText(
            "Refresh to play again",
            450,
            280
        );
    }
}