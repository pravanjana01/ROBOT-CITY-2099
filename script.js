
document.addEventListener("DOMContentLoaded", () => {
    console.log("ROBOT CITY 2099 INITIALIZING...");

    const loadingScreen = document.getElementById("loadingScreen");

    try {
        // Initialize the 3D city
        City3D.initialize();

        // Create the robot and human characters
        Robot3D.create();
        Human3D.create();

        // Activate project interactions
        CityInteraction.initialize();
        AnimationController.initialize();
        CameraController.initialize();

        console.log("ROBOT CITY 2099 READY!");

        if (loadingScreen) {
            loadingScreen.classList.add("loading-complete");

            setTimeout(() => {
                loadingScreen.style.display = "none";
            }, 700);
        }

        VoiceSystem.speak(
            "Welcome explorer! I am Robo. Welcome to Robot City 2099!"
        );

    } catch (error) {
        console.error("Project initialization error:", error);

        if (loadingScreen) {
            loadingScreen.innerHTML =
                "<p>Project loading error. Please check the browser console.</p>";
        }
    }
});
