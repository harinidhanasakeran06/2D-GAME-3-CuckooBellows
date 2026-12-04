export class RoomManager {
    constructor() {
        this.currentRoom = 1;

        this.rooms = [
            "Clockmaker Attic",
            "Twin Hearth Room",
            "Pendulum Chamber",
            "Final Workshop"
        ];
    }

    nextRoom() {
        if (this.currentRoom < this.rooms.length) {
            this.currentRoom++;
            return true;
        }

        return false;
    }

    getRoomName() {
        return this.rooms[this.currentRoom - 1];
    }

    reset() {
        this.currentRoom = 1;
    }
}