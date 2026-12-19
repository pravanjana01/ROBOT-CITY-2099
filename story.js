
const StorySystem = {
    missions: {
        memory: {
            title: "MEMORY MASTER",
            description: "Test your memory and discover your hidden talent!",
            questions: [
                {
                    question: "Which planet is known as the Red Planet?",
                    answers: ["Earth", "Mars", "Venus"],
                    correct: 1
                },
                {
                    question: "How many days are there in a week?",
                    answers: ["5", "7", "10"],
                    correct: 1
                },
                {
                    question: "Which language is mainly used to structure a web page?",
                    answers: ["HTML", "Python", "SQL"],
                    correct: 0
                }
            ]
        },

        detective: {
            title: "DETECTIVE MISSION",
            description: "Solve these science and technology mysteries!",
            questions: [
                {
                    question: "Which part is called the brain of a computer?",
                    answers: ["Monitor", "CPU", "Keyboard"],
                    correct: 1
                },
                {
                    question: "What does AI stand for?",
                    answers: [
                        "Artificial Intelligence",
                        "Automatic Internet",
                        "Advanced Information"
                    ],
                    correct: 0
                },
                {
                    question: "Which device is used to capture images?",
                    answers: ["Speaker", "Camera", "Printer"],
                    correct: 1
                }
            ]
        },

        speed: {
            title: "SPEED CHALLENGE",
            description: "Answer quickly and complete the challenge!",
            questions: [
                {
                    question: "What is 10 + 5?",
                    answers: ["12", "15", "20"],
                    correct: 1
                },
                {
                    question: "Which one is a programming language?",
                    answers: ["Python", "Google", "Windows"],
                    correct: 0
                },
                {
                    question: "How many letters are there in AI?",
                    answers: ["1", "2", "3"],
                    correct: 1
                }
            ]
        }
    },

    currentMission: null,
    currentQuestion: 0,
    score: 0,

    start(missionName) {
        const mission = this.missions[missionName];
        if (!mission) return;

        this.currentMission = mission;
        this.currentQuestion = 0;
        this.score = 0;

        this.showQuestion();
    },

    showQuestion() {
        const display = document.getElementById("missionDisplay");
        if (!display || !this.currentMission) return;

        const question = this.currentMission.questions[this.currentQuestion];

        if (!question) {
            this.finish();
            return;
        }

        display.innerHTML = `
            <h3>${this.currentMission.title}</h3>
            <p>${this.currentMission.description}</p>
            <p>Question ${this.currentQuestion + 1} of ${this.currentMission.questions.length}</p>
            <h3>${question.question}</h3>
            <div class="answer-options">
                ${question.answers.map((answer, index) => `
                    <button class="answer-button" data-answer="${index}">
                        ${answer}
                    </button>
                `).join("")}
            </div>
            <p id="answerFeedback">Choose your answer!</p>
        `;

        display.querySelectorAll(".answer-button").forEach(button => {
            button.addEventListener("click", () => {
                this.checkAnswer(Number(button.dataset.answer));
            });
        });
    },

    checkAnswer(selectedAnswer) {
        if (!this.currentMission) return;

        const question = this.currentMission.questions[this.currentQuestion];
        const feedback = document.getElementById("answerFeedback");

        const buttons = document.querySelectorAll(".answer-button");
        buttons.forEach(button => {
            button.disabled = true;
        });

        if (selectedAnswer === question.correct) {
            this.score++;
            if (feedback) feedback.textContent = "Correct answer! Excellent work!";
            VoiceSystem.speak("Correct answer! Excellent work!");
        } else {
            if (feedback) {
                feedback.textContent =
                    "Not quite! Correct answer: " + question.answers[question.correct];
            }
            VoiceSystem.speak("Good try! Let's continue.");
        }

        setTimeout(() => {
            this.currentQuestion++;
            this.showQuestion();
        }, 1400);
    },

    finish() {
        const display = document.getElementById("missionDisplay");
        if (!display) return;

        const total = this.currentMission.questions.length;

        display.innerHTML = `
            <h2>MISSION COMPLETED!</h2>
            <h3>${this.currentMission.title}</h3>
            <p>Your Score: ${this.score} / ${total}</p>
            <p>${this.score === total
                ? "Perfect performance! You are a champion!"
                : "Great effort! Keep learning and improving!"}</p>
            <button id="restartMission">PLAY AGAIN</button>
        `;

        VoiceSystem.speak(
            `Mission completed. Your score is ${this.score} out of ${total}.`
        );

        document.getElementById("restartMission").addEventListener("click", () => {
            const missionName = Object.keys(this.missions).find(
                key => this.missions[key] === this.currentMission
            );
            this.start(missionName);
        });
    }
};
