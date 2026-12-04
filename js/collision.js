export class Collision {
    check(player, obstacles) {
        for (const obstacle of obstacles.items) {
            const hit =
                player.x < obstacle.x + obstacle.width &&
                player.x + player.width > obstacle.x &&
                player.y < obstacle.y + obstacle.height &&
                player.y + player.height > obstacle.y;

            if (hit) {
                player.x = Math.max(0, obstacle.x - player.width);
                return true;
            }
        }

        return false;
    }
}