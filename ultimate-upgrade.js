/* ROBOT CITY 2099 - FINAL INTERFACE UPGRADE */
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("future-entry");

    // Add a compact holographic control panel without replacing the existing 3D city.
    const city = document.getElementById("city3d-container");
    if (city && !document.getElementById("cityHud")) {
        const hud = document.createElement("div");
        hud.className = "city-hud";
        hud.id = "cityHud";
        hud.innerHTML = `
            <div class="city-hud-title">◈ CITY CONTROL / 2099</div>
            <div class="city-hud-row"><span>GRID</span><strong>ONLINE</strong></div>
            <div class="city-hud-row"><span>ENERGY</span><strong>STABLE</strong></div>
            <div class="city-hud-row"><span>AI NETWORK</span><strong>ACTIVE</strong></div>
            <button class="city-hud-button" id="hudRoboButton" type="button">CONTACT ROBO</button>
        `;
        city.appendChild(hud);

        document.getElementById("hudRoboButton").addEventListener("click", () => {
            const chat = document.getElementById("chatInput");
            if (chat) {
                chat.value = "Hello Robo, tell me about Robot City 2099";
                chat.focus();
                document.getElementById("assistant")?.scrollIntoView({ behavior: "smooth" });
            } else {
                document.getElementById("characters")?.scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    // Quick prompts make the existing offline Robo assistant easier to explore.
    const chatArea = document.querySelector(".chat-input-area");
    const chatInput = document.getElementById("chatInput");
    const sendButton = document.getElementById("sendButton");
    if (chatArea && chatInput && sendButton && !document.getElementById("chatSuggestions")) {
        const suggestions = document.createElement("div");
        suggestions.className = "chat-suggestions";
        suggestions.id = "chatSuggestions";
        [
            "Tell me about AI",
            "What is Python?",
            "Show my missions",
            "Who are you?"
        ].forEach(prompt => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "chat-suggestion";
            button.textContent = prompt;
            button.addEventListener("click", () => {
                chatInput.value = prompt;
                sendButton.click();
            });
            suggestions.appendChild(button);
        });
        chatArea.parentNode.insertBefore(suggestions, chatArea);
    }

    // Keep the loading overlay from blocking the page if an initialization error occurs.
    const loading = document.getElementById("loadingScreen");
    if (loading) {
        window.setTimeout(() => {
            if (!loading.classList.contains("loading-complete")) {
                loading.classList.add("loading-complete");
            }
        }, 6500);
    }
});
