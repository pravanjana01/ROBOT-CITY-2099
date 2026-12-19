
const VoiceSystem = {
    speaking: false,

    speak(text) {
        if (!("speechSynthesis" in window)) {
            console.log("Speech is not supported in this browser.");
            return;
        }

        window.speechSynthesis.cancel();

        const message = new SpeechSynthesisUtterance(text);
        message.lang = "en-US";
        message.rate = 0.95;
        message.pitch = 1;
        message.volume = 1;

        message.onstart = () => {
            this.speaking = true;
        };

        message.onend = () => {
            this.speaking = false;
        };

        message.onerror = () => {
            this.speaking = false;
        };

        window.speechSynthesis.speak(message);
    },

    stop() {
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        this.speaking = false;
    },

    listen(onResult) {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            this.speak("Voice recognition is not supported in this browser.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            const spokenText = event.results[0][0].transcript;
            if (typeof onResult === "function") {
                onResult(spokenText);
            }
        };

        recognition.onerror = () => {
            this.speak("Sorry, I could not hear you. Please try again.");
        };

        recognition.start();
    }
};
