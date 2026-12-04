export class Sound {
    constructor() {
        this.audioContext = null;
    }

    initialize() {
        if (!this.audioContext) {
            this.audioContext = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();
        }

        if (this.audioContext.state === "suspended") {
            this.audioContext.resume();
        }
    }

    play(frequency = 440, duration = 0.2) {
        this.initialize();

        const oscillator =
            this.audioContext.createOscillator();

        const gain =
            this.audioContext.createGain();

        oscillator.frequency.value = frequency;
        oscillator.type = "sine";

        gain.gain.setValueAtTime(
            0.1,
            this.audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            this.audioContext.currentTime + duration
        );

        oscillator.connect(gain);
        gain.connect(this.audioContext.destination);

        oscillator.start();
        oscillator.stop(
            this.audioContext.currentTime + duration
        );
    }
}