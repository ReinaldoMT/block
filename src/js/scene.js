/**
 * Three.js Scene Management
 * Responsible for: renderer, camera, lighting
 */

const SceneManager = {
    scene: null,
    camera: null,
    renderer: null,

    /**
     * Initializes the Three.js scene
     */
    init() {
        this.createScene();
        this.createCamera();
        this.createRenderer();
        this.createLighting();
        this.setupResize();
        return this;
    },

    /**
     * Creates the main scene
     */
    createScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(CONFIG.colors.sky);
    },

    /**
     * Creates the perspective camera
     */
    createCamera() {
        const { fov, near, far } = CONFIG.camera;
        this.camera = new THREE.PerspectiveCamera(
            fov,
            window.innerWidth / window.innerHeight,
            near,
            far
        );
        this.camera.position.set(5, 5, 5);
        this.camera.lookAt(0, 0, 0);
    },

    /**
     * Creates the WebGL renderer
     */
    createRenderer() {
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.body.appendChild(this.renderer.domElement);
    },

    /**
     * Sets up scene lighting
     */
    createLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        // Directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 10);
        directionalLight.castShadow = true;
        
        // Shadow configuration
        const shadowConfig = directionalLight.shadow;
        shadowConfig.mapSize.width = 2048;
        shadowConfig.mapSize.height = 2048;
        shadowConfig.camera.near = 0.5;
        shadowConfig.camera.far = 50;
        shadowConfig.camera.left = -20;
        shadowConfig.camera.right = 20;
        shadowConfig.camera.top = 20;
        shadowConfig.camera.bottom = -20;
        
        this.scene.add(directionalLight);
    },

    /**
     * Sets up window resize handling
     */
    setupResize() {
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    },

    /**
     * Renders the scene
     */
    render() {
        this.renderer.render(this.scene, this.camera);
    },

    /**
     * Adds object to the scene
     */
    add(object) {
        this.scene.add(object);
    },

    /**
     * Removes object from the scene
     */
    remove(object) {
        this.scene.remove(object);
    }
};
