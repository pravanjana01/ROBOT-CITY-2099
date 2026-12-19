
const City3D = {

    scene: null,
    camera: null,
    renderer: null,
    clock: null,
    buildings: [],

    initialize() {

        const container = document.getElementById("city3d-container");

        if (!container || typeof THREE === "undefined") {
            console.error("City container or Three.js not found!");
            return;
        }

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x050816);
        this.scene.fog = new THREE.Fog(0x050816, 35, 110);

        this.camera = new THREE.PerspectiveCamera(
            60,
            container.clientWidth / container.clientHeight,
            0.1,
            500
        );

        this.camera.position.set(0, 15, 35);
        this.camera.lookAt(0, 4, -10);

        this.renderer = new THREE.WebGLRenderer({
            antialias: true
        });

        this.renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        this.renderer.setSize(
            container.clientWidth,
            container.clientHeight
        );

        this.renderer.shadowMap.enabled = true;

        container.appendChild(this.renderer.domElement);

        this.clock = new THREE.Clock();

        this.createLights();
        this.createGround();
        this.createRoad();
        this.createBuildings();
        this.createStars();

        window.addEventListener("resize", () => this.resize());

        this.animate();

        console.log("ROBOT CITY 3D READY!");
    },

    createLights() {

        const ambient = new THREE.AmbientLight(0x9bbcff, 1.2);
        this.scene.add(ambient);

        const blueLight = new THREE.PointLight(0x00eaff, 3, 80);
        blueLight.position.set(0, 15, 5);
        this.scene.add(blueLight);

        const pinkLight = new THREE.PointLight(0xff3cac, 2, 70);
        pinkLight.position.set(-15, 10, -10);
        this.scene.add(pinkLight);
    },

    createGround() {

        const geometry = new THREE.PlaneGeometry(120, 120);

        const material = new THREE.MeshStandardMaterial({
            color: 0x071329,
            metalness: 0.7,
            roughness: 0.5
        });

        const ground = new THREE.Mesh(geometry, material);

        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.2;

        ground.receiveShadow = true;

        this.scene.add(ground);

        const grid = new THREE.GridHelper(
            120,
            60,
            0x00eaff,
            0x173c66
        );

        grid.position.y = -0.1;
        this.scene.add(grid);
    },

    createRoad() {

        const roadGeometry = new THREE.PlaneGeometry(14, 120);

        const roadMaterial = new THREE.MeshStandardMaterial({
            color: 0x101a2d,
            metalness: 0.8,
            roughness: 0.3
        });

        const road = new THREE.Mesh(
            roadGeometry,
            roadMaterial
        );

        road.rotation.x = -Math.PI / 2;
        road.position.set(0, 0, -5);

        this.scene.add(road);

        const lineMaterial = new THREE.MeshBasicMaterial({
            color: 0x00eaff
        });

        for (let x of [-6.8, 6.8]) {

            const line = new THREE.Mesh(
                new THREE.BoxGeometry(0.12, 0.05, 120),
                lineMaterial
            );

            line.position.set(x, 0.08, -5);
            this.scene.add(line);
        }
    },

    createBuildings() {

        const colors = [
            0x12375a,
            0x172a50,
            0x20264d,
            0x102c45
        ];

        for (let side of [-1, 1]) {

            for (let i = 0; i < 12; i++) {

                const width = 3 + Math.random() * 2;
                const height = 5 + Math.random() * 16;
                const depth = 3 + Math.random() * 4;

                const geometry = new THREE.BoxGeometry(
                    width,
                    height,
                    depth
                );

                const material = new THREE.MeshStandardMaterial({
                    color: colors[
                        Math.floor(Math.random() * colors.length)
                    ],
                    metalness: 0.7,
                    roughness: 0.3
                });

                const building = new THREE.Mesh(
                    geometry,
                    material
                );

                building.position.set(
                    side * (11 + Math.random() * 12),
                    height / 2,
                    -i * 7
                );

                building.castShadow = true;
                building.receiveShadow = true;

                this.scene.add(building);

                this.buildings.push(building);

                this.addWindows(building);
            }
        }
    },

    addWindows(building) {

        const windowMaterial = new THREE.MeshBasicMaterial({
            color: 0x00dfff
        });

        for (let y = 1; y < building.geometry.parameters.height - 1; y += 2) {

            for (let x = -1; x <= 1; x += 2) {

                const windowMesh = new THREE.Mesh(
                    new THREE.BoxGeometry(0.45, 0.7, 0.08),
                    windowMaterial
                );

                windowMesh.position.set(
                    x,
                    y - building.geometry.parameters.height / 2,
                    building.geometry.parameters.depth / 2 + 0.05
                );

                building.add(windowMesh);
            }
        }
    },

    createStars() {

        const starGeometry = new THREE.BufferGeometry();

        const positions = [];

        for (let i = 0; i < 1500; i++) {

            positions.push(
                (Math.random() - 0.5) * 180,
                Math.random() * 70 + 10,
                (Math.random() - 0.5) * 180
            );
        }

        starGeometry.setAttribute(
            "position",
            new THREE.Float32BufferAttribute(positions, 3)
        );

        const starMaterial = new THREE.PointsMaterial({
            color: 0x9defff,
            size: 0.18
        });

        const stars = new THREE.Points(
            starGeometry,
            starMaterial
        );

        this.scene.add(stars);
    },

    resize() {

        const container = document.getElementById("city3d-container");

        if (!container || !this.renderer) return;

        const width = container.clientWidth;
        const height = container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
    },

    animate() {

        requestAnimationFrame(() => this.animate());

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

};
