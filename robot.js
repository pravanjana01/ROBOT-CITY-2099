
// ROBOT CITY 2099 - ROBOT SYSTEM

const Robo = {

    name: "ROBO",

    status: "ONLINE",

    energy: 100,

    mood: "HAPPY",

    isActive: false,

    initialize() {
        this.isActive = true;
        this.status = "ONLINE";

        console.log("ROBO SYSTEM ACTIVATED");

        this.speak(
            "Hello! I am Robo. My artificial intelligence system is ready."
        );
    },

    speak(message) {
        if (typeof RobotVoice !== "undefined") {
            RobotVoice.speak(message);
        } else {
            console.log(message);
        }
    },

    greet() {
        this.mood = "HAPPY";

        this.speak(
            "Hello human! It is wonderful to meet you. Welcome to my city."
        );
    },

    introduce() {
        this.speak(
            "I am Robo, an advanced artificial intelligence robot. " +
            "I can explore, communicate and help humans."
        );
    },

    performTask(task) {
        this.status = "WORKING";

        console.log("ROBO TASK:", task);

        this.speak(
            "I am now working on " + task + ". Please wait."
        );

        setTimeout(() => {
            this.status = "ONLINE";

            this.speak(
                "Task completed successfully. Is there anything else I can do?"
            );
        }, 2500);
    },

    think() {
        this.mood = "THINKING";

        this.speak(
            "Let me think about that. My artificial intelligence is processing your request."
        );
    },

    celebrate() {
        this.mood = "EXCITED";

        this.speak(
            "Fantastic! We completed the mission successfully!"
        );
    },

    shutdown() {
        this.isActive = false;
        this.status = "OFFLINE";

        if (typeof RobotVoice !== "undefined") {
            RobotVoice.stop();
        }

        console.log("ROBO SYSTEM SHUTDOWN");
    }

};

console.log("ROBO ARTIFICIAL INTELLIGENCE SYSTEM READY");
