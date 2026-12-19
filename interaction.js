
const CityInteraction = {
    initialize() {
        this.setupRobotControls();
        this.setupHumanControls();
        this.setupChat();
        this.setupVoice();
        this.setupMissions();
    },

    setupRobotControls() {
        const walk = document.getElementById("walkButton");
        const wave = document.getElementById("waveButton");
        const dance = document.getElementById("danceButton");

        if (walk) {
            walk.addEventListener("click", () => {
                Robot3D.walk();
                VoiceSystem.speak("Let's go for a walk!");
            });
        }

        if (wave) {
            wave.addEventListener("click", () => {
                Robot3D.wave();
                VoiceSystem.speak("Hello! Nice to meet you!");
            });
        }

        if (dance) {
            dance.addEventListener("click", () => {
                Robot3D.dance();
                VoiceSystem.speak("Let's dance!");
            });
        }
    },

    setupHumanControls() {
        const talkButton = document.getElementById("humanTalkButton");

        if (talkButton) {
            talkButton.addEventListener("click", () => {
                Human3D.talk();
                VoiceSystem.speak("Hello! Welcome to Robot City 2099!");
            });
        }
    },

    setupChat() {
        const input = document.getElementById("chatInput");
        const send = document.getElementById("sendButton");
        const messages = document.getElementById("chatMessages");

        if (!input || !send || !messages) return;

        const sendMessage = () => {
            const userText = input.value.trim();
            if (!userText) return;

            this.addMessage("You", userText, messages);
            input.value = "";

            const reply = this.getReply(userText);
            setTimeout(() => {
                this.addMessage("Robo", reply, messages);
                VoiceSystem.speak(reply);
            }, 500);
        };

        send.addEventListener("click", sendMessage);

        input.addEventListener("keydown", event => {
            if (event.key === "Enter") sendMessage();
        });
    },

    addMessage(sender, message, container) {
        const item = document.createElement("p");
        item.className = sender === "Robo" ? "robo-message" : "user-message";
        item.textContent = sender + ": " + message;
        container.appendChild(item);
        container.scrollTop = container.scrollHeight;
    },

    getReply(message) {
        const text = message.toLowerCase();

        if (text.includes("hello") || text.includes("hi")) {
            return "Hello explorer! Welcome to Robot City 2099!";
        }

        if (text.includes("your name")) {
            return "My name is Robo. I am your Robot City assistant!";
        }

        if (text.includes("ai")) {
            return "AI means Artificial Intelligence. It helps computers perform intelligent tasks.";
        }

        if (text.includes("python")) {
            return "Python is a popular programming language used in AI, data science and automation.";
        }

        if (text.includes("help")) {
            return "I can help you explore the city, play missions and learn about technology!";
        }

        if (text.includes("mission") || text.includes("game")) {
            return "Choose Memory Master, Detective Mission or Speed Challenge!";
        }

        if (text.includes("bye")) {
            return "Goodbye explorer! See you again in Robot City!";
        }

        return "That's interesting! Tell me more, explorer. You can ask me about AI, Python or missions.";
    },

    setupVoice() {
        const voiceButton = document.getElementById("voiceButton");
        const input = document.getElementById("chatInput");

        if (!voiceButton || !input) return;

        voiceButton.addEventListener("click", () => {
            VoiceSystem.listen(spokenText => {
                input.value = spokenText;
                input.focus();
            });
        });
    },

    setupMissions() {
        const memory = document.getElementById("memoryMission");
        const detective = document.getElementById("detectiveMission");
        const speed = document.getElementById("speedMission");

        if (memory) {
            memory.addEventListener("click", () => StorySystem.start("memory"));
        }

        if (detective) {
            detective.addEventListener("click", () => StorySystem.start("detective"));
        }

        if (speed) {
            speed.addEventListener("click", () => StorySystem.start("speed"));
        }
    }
};
