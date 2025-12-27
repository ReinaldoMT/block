/**
 * Gerenciamento da Cena Three.js
 * Responsável por: renderer, câmera, iluminação
 */

const SceneManager = {
    scene: null,
    camera: null,
    renderer: null,

    /**
     * Inicializa a cena Three.js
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
     * Cria a cena principal
     */
    createScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(CONFIG.colors.sky);
    },

    /**
     * Cria a câmera perspectiva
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
     * Cria o renderizador WebGL
     */
    createRenderer() {
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.body.appendChild(this.renderer.domElement);
    },

    /**
     * Configura iluminação da cena
     */
    createLighting() {
        // Luz ambiente
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        // Luz direcional (sol)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 10);
        directionalLight.castShadow = true;
        
        // Configurações de sombra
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
     * Configura redimensionamento da janela
     */
    setupResize() {
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    },

    /**
     * Renderiza a cena
     */
    render() {
        this.renderer.render(this.scene, this.camera);
    },

    /**
     * Adiciona objeto à cena
     */
    add(object) {
        this.scene.add(object);
    },

    /**
     * Remove objeto da cena
     */
    remove(object) {
        this.scene.remove(object);
    }
};
