
const RobotCityMusic = {
    audio: null,
    master: null,
    isPlaying: false,
    timer: null,

    async initialize() {
        const button = document.createElement("button");
        button.id = "robot-music-button";
        button.textContent = "🎵 MUSIC: OFF";

        Object.assign(button.style, {
            position: "fixed",
            bottom: "20px",
            right: "20px",
            zIndex: "99999",
            padding: "14px 22px",
            borderRadius: "30px",
            border: "1px solid #00ffff",
            background: "#071a35",
            color: "#00ffff",
            fontSize: "14px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 0 15px #00ffff"
        });

        document.body.appendChild(button);

        button.onclick = async () => {
            if (this.isPlaying) {
                this.stop();
                button.textContent = "🎵 MUSIC: OFF";
            } else {
                await this.start();
                button.textContent = "🔊 MUSIC: ON";
            }
        };
    },

    async start() {
        if (this.isPlaying) return;

        const AudioClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioClass) return;

        if (!this.audio) {
            this.audio = new AudioClass();
            this.master = this.audio.createGain();
            this.master.gain.value = 0;
            this.master.connect(this.audio.destination);
        }

        await this.audio.resume();

        this.master.gain.cancelScheduledValues(
            this.audio.currentTime
        );

        this.master.gain.setTargetAtTime(
            0.35,
            this.audio.currentTime,
            1
        );

        this.isPlaying = true;
        this.playMelody();

        this.timer = setInterval(() => {
            if (this.isPlaying) this.playMelody();
        }, 5000);
    },

    playMelody() {
        if (!this.audio || !this.isPlaying) return;

        const now = this.audio.currentTime;

        // Original soft cinematic piano-style melody
        const melody = [
            [261.63, 0],
            [329.63, 1],
            [392.00, 2],
            [329.63, 3],
            [293.66, 4],
            [349.23, 5],
            [440.00, 6],
            [392.00, 7]
        ];

        melody.forEach(([frequency, delay]) => {
            this.playNote(frequency, now + delay * 0.55);
        });

        // Soft atmospheric background chord
        [130.81, 164.81, 196.00].forEach((frequency, i) => {
            this.playPad(frequency, now + i * 0.04);
        });
    },

    playNote(frequency, startTime) {
        const oscillator = this.audio.createOscillator();
        const gain = this.audio.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(
            frequency,
            startTime
        );

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(
            0.18,
            startTime + 0.12
        );
        gain.gain.exponentialRampToValueAtTime(
            0.001,
            startTime + 2
        );

        oscillator.connect(gain);
        gain.connect(this.master);

        oscillator.start(startTime);
        oscillator.stop(startTime + 2.1);
    },

    playPad(frequency, startTime) {
        const oscillator = this.audio.createOscillator();
        const gain = this.audio.createGain();

        oscillator.type = "triangle";
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(
            0.035,
            startTime + 2
        );
        gain.gain.setTargetAtTime(
            0.001,
            startTime + 4,
            1
        );

        oscillator.connect(gain);
        gain.connect(this.master);

        oscillator.start(startTime);
        oscillator.stop(startTime + 7);
    },

    stop() {
        this.isPlaying = false;

        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }

        if (this.master && this.audio) {
            this.master.gain.cancelScheduledValues(
                this.audio.currentTime
            );

            this.master.gain.setTargetAtTime(
                0,
                this.audio.currentTime,
                0.3
            );
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    RobotCityMusic.initialize();
});
