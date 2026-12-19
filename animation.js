
const AnimationController = {
    initialize() {
        this.revealElements();
        this.setupButtonEffects();
        this.setupScrollEffect();
    },

    revealElements() {
        const elements = document.querySelectorAll(
            ".hero-content, .section-title, .character-stage, .mission-card, .city-section"
        );

        if (!("IntersectionObserver" in window)) {
            elements.forEach(element => element.classList.add("visible"));
            return;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        elements.forEach(element => observer.observe(element));
    },

    setupButtonEffects() {
        document.querySelectorAll("button").forEach(button => {
            button.addEventListener("pointerdown", () => {
                button.classList.add("button-pressed");
            });

            ["pointerup", "pointerleave", "pointercancel"].forEach(eventName => {
                button.addEventListener(eventName, () => {
                    button.classList.remove("button-pressed");
                });
            });
        });
    },

    setupScrollEffect() {
        const header = document.querySelector("header");
        if (!header) return;

        const updateHeader = () => {
            header.classList.toggle("scrolled", window.scrollY > 40);
        };

        window.addEventListener("scroll", updateHeader, { passive: true });
        updateHeader();
    }
};
