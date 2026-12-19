
const Human3D = {
    scene: null,
    camera: null,
    renderer: null,
    group: null,
    talking: false,
    clock: null,
    animationId: null,

    create() {
        const container = document.getElementById("human3d-container");
        if (!container || typeof THREE === "undefined") return;

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x071323);

        this.camera = new THREE.PerspectiveCamera(
            45,
            container.clientWidth / Math.max(container.clientHeight, 1),
            0.1,
            100
        );
        this.camera.position.set(0, 2.5, 7);
        this.camera.lookAt(0, 1.5, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(this.renderer.domElement);

        this.clock = new THREE.Clock();

        this.scene.add(new THREE.HemisphereLight(0xbdeaff, 0x18243b, 2));

        const light = new THREE.DirectionalLight(0xffffff, 2);
        light.position.set(3, 5, 5);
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
        ground.position.y = -0.05;
        this.scene.add(ground);

        window.addEventListener("resize", () => this.resize());
        this.animate();
    },

    createBody() {
        const material = new THREE.MeshStandardMaterial({
            color: 0x2878b8,
            metalness: 0.35,
            roughness: 0.45
        });

        const body = new THREE.Mesh(
            new THREE.CylinderGeometry(0.48, 0.58, 1.2, 32),
            material
        );
        body.position.y = 1.45;
        this.group.add(body);
    },

    createHead() {
        const skin = new THREE.MeshStandardMaterial({
            color: 0xd99a72,
            roughness: 0.8
        });

        const head = new THREE.Mesh(
            new THREE.SphereGeometry(0.48, 32, 32),
            skin
        );
        head.position.y = 2.45;
        head.scale.set(0.85, 1, 0.85);
        this.group.add(head);

        const hair = new THREE.Mesh(
            new THREE.SphereGeometry(0.49, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
            new THREE.MeshStandardMaterial({ color: 0x172033 })
        );
        hair.position.y = 2.62;
        this.group.add(hair);

        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0x101820
        });

        [-0.16, 0.16].forEach(x => {
            const eye = new THREE.Mesh(
                new THREE.SphereGeometry(0.045, 16, 16),
                eyeMaterial
            );
            eye.position.set(x, 2.48, 0.39);
            this.group.add(eye);
        });
    },

    createArms() {
        const material = new THREE.MeshStandardMaterial({
            color: 0x2878b8
        });

        this.leftArm = new THREE.Group();
        this.rightArm = new THREE.Group();

        [-1, 1].forEach((side, index) => {
            const arm = new THREE.Mesh(
                new THREE.CylinderGeometry(0.13, 0.16, 0.9, 20),
                material
            );

            arm.position.y = -0.35;
            const holder = index === 0 ? this.leftArm : this.rightArm;
            holder.position.set(side * 0.55, 1.85, 0);
            holder.add(arm);
            this.group.add(holder);
        });
    },

    createLegs() {
        const material = new THREE.MeshStandardMaterial({
            color: 0x182c48
        });

        [-0.22, 0.22].forEach(x => {
            const leg = new THREE.Mesh(
                new THREE.CylinderGeometry(0.17, 0.19, 0.85, 20),
                material
            );
            leg.position.set(x, 0.42, 0);
            this.group.add(leg);
        });
    },

    talk() {
        this.talking = !this.talking;
    },

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());

        const time = this.clock.getElapsedTime();

        if (this.group) {
            this.group.position.y = Math.sin(time * 2) * 0.04;

            if (this.talking) {
                this.group.rotation.y = Math.sin(time * 3) * 0.08;
                this.leftArm.rotation.x = Math.sin(time * 4) * 0.25;
            } else {
                this.group.rotation.y = 0;
                this.leftArm.rotation.x = 0;
            }
        }

        this.renderer.render(this.scene, this.camera);
    },

    resize() {
        const container = document.getElementById("human3d-container");
        if (!container || !this.renderer || !this.camera) return;

        const width = container.clientWidth;
        const height = container.clientHeight || 1;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
};
