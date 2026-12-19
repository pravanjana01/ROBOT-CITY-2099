
const Robot3D = {
    scene: null,
    camera: null,
    renderer: null,
    group: null,
    head: null,
    leftArm: null,
    rightArm: null,
    leftLeg: null,
    rightLeg: null,
    walking: false,
    dancing: false,
    waving: false,
    clock: null,
    eyes: [],

    create() {
        const container = document.getElementById("robot3d-container");
        if (!container || typeof THREE === "undefined") return;

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x071323);

        this.camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / Math.max(container.clientHeight, 1),
            0.1,
            100
        );
        this.camera.position.set(0, 2.3, 7);
        this.camera.lookAt(0, 1.5, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(this.renderer.domElement);

        this.clock = new THREE.Clock();

        this.scene.add(new THREE.HemisphereLight(0xbdeaff, 0x18243b, 2));

        const light = new THREE.DirectionalLight(0xffffff, 2);
        light.position.set(4, 6, 5);
        this.scene.add(light);

        this.group = new THREE.Group();
        this.scene.add(this.group);

        this.createBody();
        this.createHead();
        this.createArms();
        this.createLegs();

        const ground = new THREE.Mesh(
            new THREE.CircleGeometry(2, 48),
            new THREE.MeshStandardMaterial({
                color: 0x102b42,
                metalness: 0.5,
                roughness: 0.6
            })
        );
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -0.08;
        this.scene.add(ground);

        window.addEventListener("resize", () => this.resize());
        this.animate();
    },

    createBody() {
        const metal = new THREE.MeshStandardMaterial({
            color: 0x159bbd,
            metalness: 0.7,
            roughness: 0.3
        });

        const body = new THREE.Mesh(
            new THREE.BoxGeometry(1.15, 1.2, 0.7),
            metal
        );
        body.position.y = 1.45;
        this.group.add(body);

        const chestLight = new THREE.Mesh(
            new THREE.SphereGeometry(0.12, 20, 20),
            new THREE.MeshStandardMaterial({
                color: 0x00ffff,
                emissive: 0x00aaff,
                emissiveIntensity: 2
            })
        );
        chestLight.position.set(0, 1.5, 0.37);
        this.group.add(chestLight);
    },

    createHead() {
        const metal = new THREE.MeshStandardMaterial({
            color: 0x91d9e9,
            metalness: 0.65,
            roughness: 0.25
        });

        this.head = new THREE.Group();

        const headShape = new THREE.Mesh(
            new THREE.SphereGeometry(0.55, 32, 32),
            metal
        );
        this.head.add(headShape);

        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0x00ffff,
            emissive: 0x00ddff,
            emissiveIntensity: 3
        });

        this.eyes = [];
        [-0.2, 0.2].forEach(x => {
            const eye = new THREE.Mesh(
                new THREE.SphereGeometry(0.07, 20, 20),
                eyeMaterial
            );
            eye.position.set(x, 0.05, 0.48);
            this.head.add(eye);
            this.eyes.push(eye);
        });

        const antenna = new THREE.Mesh(
            new THREE.CylinderGeometry(0.025, 0.025, 0.35, 12),
            metal
        );
        antenna.position.y = 0.75;
        this.head.add(antenna);

        const antennaLight = new THREE.Mesh(
            new THREE.SphereGeometry(0.09, 16, 16),
            eyeMaterial
        );
        antennaLight.position.y = 0.95;
        this.head.add(antennaLight);

        this.head.position.y = 2.55;
        this.group.add(this.head);
    },

    createArms() {
        const material = new THREE.MeshStandardMaterial({
            color: 0x159bbd,
            metalness: 0.6
        });

        this.leftArm = this.createLimb(material);
        this.rightArm = this.createLimb(material);

        this.leftArm.position.set(-0.72, 1.9, 0);
        this.rightArm.position.set(0.72, 1.9, 0);

        this.group.add(this.leftArm);
        this.group.add(this.rightArm);
    },

    createLimb(material) {
        const pivot = new THREE.Group();

        const arm = new THREE.Mesh(
            new THREE.CylinderGeometry(0.16, 0.2, 0.85, 20),
            material
        );
        arm.position.y = -0.4;
        pivot.add(arm);

        const hand = new THREE.Mesh(
            new THREE.SphereGeometry(0.19, 20, 20),
            material
        );
        hand.position.y = -0.85;
        pivot.add(hand);

        return pivot;
    },

    createLegs() {
        const material = new THREE.MeshStandardMaterial({
            color: 0x246080,
            metalness: 0.5
        });

        this.leftLeg = this.createLeg(material);
        this.rightLeg = this.createLeg(material);

        this.leftLeg.position.set(-0.3, 0.9, 0);
        this.rightLeg.position.set(0.3, 0.9, 0);

        this.group.add(this.leftLeg);
        this.group.add(this.rightLeg);
    },

    createLeg(material) {
        const pivot = new THREE.Group();

        const leg = new THREE.Mesh(
            new THREE.CylinderGeometry(0.19, 0.22, 0.8, 20),
            material
        );
        leg.position.y = -0.4;
        pivot.add(leg);

        return pivot;
    },

    walk() {
        this.walking = !this.walking;
        this.dancing = false;
        this.waving = false;
    },

    wave() {
        this.waving = !this.waving;
        this.walking = false;
        this.dancing = false;
    },

    dance() {
        this.dancing = !this.dancing;
        this.walking = false;
        this.waving = false;
    },

    animate() {
        requestAnimationFrame(() => this.animate());

        if (!this.renderer || !this.scene || !this.camera) return;

        const time = this.clock.getElapsedTime();

        this.group.position.y = Math.sin(time * 2) * 0.04;

        // Natural idle motion: gentle head movement and occasional blinking.
        if (this.head) {
            const active = this.walking || this.waving || this.dancing;
            this.head.rotation.y = active
                ? Math.sin(time * 2.5) * 0.08
                : Math.sin(time * 0.8) * 0.045;
            this.head.rotation.x = Math.sin(time * 1.2) * 0.025;

            const blink = Math.pow(Math.max(0, Math.cos(time * 0.72)), 90);
            this.eyes.forEach(eye => {
                eye.scale.y = 1 - blink * 0.88;
            });
        }

        this.leftArm.rotation.z = 0;
        this.rightArm.rotation.z = 0;
        this.leftLeg.rotation.x = 0;
        this.rightLeg.rotation.x = 0;
        this.group.rotation.y = 0;

        if (this.walking) {
            this.leftLeg.rotation.x = Math.sin(time * 6) * 0.65;
            this.rightLeg.rotation.x = -Math.sin(time * 6) * 0.65;
            this.leftArm.rotation.x = -Math.sin(time * 6) * 0.45;
            this.rightArm.rotation.x = Math.sin(time * 6) * 0.45;
        }

        if (this.waving) {
            this.rightArm.rotation.z = -Math.sin(time * 5) * 0.7 - 0.8;
        }

        if (!this.walking && !this.waving && !this.dancing) {
            this.leftArm.rotation.x = Math.sin(time * 1.1) * 0.035;
            this.rightArm.rotation.x = -Math.sin(time * 1.1) * 0.035;
        }

        if (this.dancing) {
            this.group.rotation.y = Math.sin(time * 4) * 0.4;
            this.leftArm.rotation.z = Math.sin(time * 5) * 0.8;
            this.rightArm.rotation.z = -Math.sin(time * 5) * 0.8;
            this.leftLeg.rotation.x = Math.sin(time * 5) * 0.5;
            this.rightLeg.rotation.x = -Math.sin(time * 5) * 0.5;
        }

        this.renderer.render(this.scene, this.camera);
    },

    resize() {
        const container = document.getElementById("robot3d-container");
        if (!container || !this.renderer || !this.camera) return;

        const width = container.clientWidth;
        const height = container.clientHeight || 1;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
};
