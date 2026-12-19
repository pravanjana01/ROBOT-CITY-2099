
const CameraController = {
    initialize() {
        this.setupCityCamera();
        this.setupRobotCamera();
        this.setupHumanCamera();
    },

    setupCityCamera() {
        const container = document.getElementById("city3d-container");
        if (!container) return;

        container.addEventListener("pointermove", event => {
            if (!City3D.camera) return;

            const rect = container.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            City3D.camera.position.x = (x - 0.5) * 5;
            City3D.camera.position.y = 12 + (0.5 - y) * 2;
            City3D.camera.lookAt(0, 4, -10);
        });
    },

    setupRobotCamera() {
        const container = document.getElementById("robot3d-container");
        if (!container) return;

        container.addEventListener("pointermove", event => {
            if (!Robot3D.camera) return;

            const rect = container.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;

            Robot3D.camera.position.x = (x - 0.5) * 1.5;
            Robot3D.camera.lookAt(0, 1.5, 0);
        });
    },

    setupHumanCamera() {
        const container = document.getElementById("human3d-container");
        if (!container) return;

        container.addEventListener("pointermove", event => {
            if (!Human3D.camera) return;

            const rect = container.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width;

            Human3D.camera.position.x = (x - 0.5) * 1.2;
            Human3D.camera.lookAt(0, 1.5, 0);
        });
    }
};
