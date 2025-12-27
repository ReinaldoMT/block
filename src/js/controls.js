/**
 * Sistema de Controles
 * Responsável por: input de teclado e mouse
 */

const Controls = {
    keys: {},
    isDragging: false,
    isRotatingCamera: false,
    previousMousePosition: { x: 0, y: 0 },
    mousePosition: { x: 0, y: 0 },

    // Raycaster para detecção de cliques
    raycaster: new THREE.Raycaster(),
    mouse: new THREE.Vector2(),

    /**
     * Inicializa todos os listeners de controle
     */
    init() {
        this.setupKeyboard();
        this.setupMouse();
        this.setupCrosshair();
        return this;
    },

    /**
     * Configura eventos de teclado
     */
    setupKeyboard() {
        document.addEventListener('keydown', (e) => this.onKeyDown(e));
        document.addEventListener('keyup', (e) => this.onKeyUp(e));
    },

    /**
     * Handler de tecla pressionada
     */
    onKeyDown(e) {
        this.keys[e.key.toLowerCase()] = true;
        this.keys[e.code] = true;

        // Pulo
        if (e.code === 'Space' || e.key === ' ') {
            Character.jump();
        }

        // Reset
        if (e.key.toLowerCase() === 'r') {
            Character.reset();
        }

        // Alternar câmera
        if (e.code === 'F1') {
            CameraController.toggleMode();
        }

        e.preventDefault();
    },

    /**
     * Handler de tecla solta
     */
    onKeyUp(e) {
        this.keys[e.key.toLowerCase()] = false;
        this.keys[e.code] = false;
    },

    /**
     * Configura eventos de mouse
     */
    setupMouse() {
        const canvas = SceneManager.renderer.domElement;

        // Botão do meio para arrastar
        canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
        document.addEventListener('mouseup', (e) => this.onMouseUp(e));

        // Scroll para zoom
        canvas.addEventListener('wheel', (e) => {
            CameraController.zoom(e.deltaY);
            e.preventDefault();
        }, { passive: false });

        // Bloquear menu de contexto
        canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    },

    /**
     * Handler de mouse pressionado
     */
    onMouseDown(e) {
        // Botão do meio - arrastar personagem
        if (e.button === 1) {
            this.isDragging = true;
            this.previousMousePosition = { x: e.clientX, y: e.clientY };
        }
        
        // Botão direito - rotacionar câmera
        if (e.button === 2) {
            this.isRotatingCamera = true;
            this.previousMousePosition = { x: e.clientX, y: e.clientY };
        }

        // Botão esquerdo - coletar bloco
        if (e.button === 0) {
            this.collectBlock(e);
        }
    },

    /**
     * Handler de movimento do mouse
     */
    onMouseMove(e) {
        // Atualizar posição do mouse
        this.mousePosition = { x: e.clientX, y: e.clientY };

        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;

        // Arrastar personagem
        if (this.isDragging) {
            this.handleDrag(deltaX, deltaY);
        }

        // Rotacionar câmera
        if (this.isRotatingCamera) {
            CameraController.rotate(deltaX, deltaY);
        }

        this.previousMousePosition = { x: e.clientX, y: e.clientY };
    },

    /**
     * Handler de mouse solto
     */
    onMouseUp(e) {
        if (e.button === 1) this.isDragging = false;
        if (e.button === 2) this.isRotatingCamera = false;
    },

    /**
     * Processa arrasto do personagem
     */
    handleDrag(deltaX, deltaY) {
        const character = Character.group;
        let newX = character.position.x + deltaX * 0.02;
        let newZ = character.position.z + deltaY * 0.02;

        // Resolver colisão
        const resolved = World.resolveCollision(
            character.position.x,
            character.position.z,
            newX,
            newZ
        );

        character.position.x = resolved.x;
        character.position.z = resolved.z;

        // Rotacionar na direção do movimento
        if (Math.abs(deltaX) > 1 || Math.abs(deltaY) > 1) {
            Character.state.targetRotationY = Math.atan2(deltaX, deltaY);
        }

        // Limitar posição
        const limit = CONFIG.world.boundaryLimit;
        character.position.x = Utils.clamp(character.position.x, -limit, limit);
        character.position.z = Utils.clamp(character.position.z, -limit, limit);
    },

    /**
     * Configura a mira (crosshair)
     */
    setupCrosshair() {
        const crosshair = document.getElementById('crosshair');
        
        document.addEventListener('mousemove', (e) => {
            if (crosshair) {
                crosshair.style.left = (e.clientX - 10) + 'px';
                crosshair.style.top = (e.clientY - 10) + 'px';
            }
        });
    },

    /**
     * Tenta coletar um bloco na posição do mouse
     */
    collectBlock(event) {
        // Calcular posição normalizada do mouse
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Configurar raycaster
        this.raycaster.setFromCamera(this.mouse, SceneManager.camera);

        // Verificar interseções com blocos
        const intersects = this.raycaster.intersectObjects(World.collectibleBlocks, false);

        if (intersects.length > 0) {
            const hitBlock = intersects[0].object;
            const distance = intersects[0].distance;

            // Verificar distância máxima
            if (distance < CONFIG.collection.maxDistance && hitBlock.userData.isCollectible) {
                // Adicionar ao inventário
                Inventory.add(hitBlock.userData.blockType);
                
                // Remover do mundo
                World.removeBlock(hitBlock);
            }
        }
    },

    /**
     * Processa movimento do personagem baseado nas teclas
     * @returns {{moveX: number, moveZ: number}}
     */
    getMovementInput() {
        const speed = CONFIG.movement.speed;
        let moveX = 0;
        let moveZ = 0;

        if (CameraController.isFirstPerson) {
            // Movimento relativo à direção do personagem
            let forward = 0;
            let strafe = 0;

            if (this.keys['arrowup'] || this.keys['w']) forward += speed;
            if (this.keys['arrowdown'] || this.keys['s']) forward -= speed;
            if (this.keys['arrowleft'] || this.keys['a']) strafe += speed;
            if (this.keys['arrowright'] || this.keys['d']) strafe -= speed;

            // Converter para coordenadas globais
            const rotation = Character.group.rotation.y;
            moveX = Math.sin(rotation) * forward + Math.sin(rotation + Math.PI/2) * strafe;
            moveZ = Math.cos(rotation) * forward + Math.cos(rotation + Math.PI/2) * strafe;
        } else {
            // Movimento em coordenadas globais
            if (this.keys['arrowleft'] || this.keys['a']) moveX -= speed;
            if (this.keys['arrowright'] || this.keys['d']) moveX += speed;
            if (this.keys['arrowup'] || this.keys['w']) moveZ -= speed;
            if (this.keys['arrowdown'] || this.keys['s']) moveZ += speed;
        }

        // Rotação manual
        if (this.keys['q']) {
            Character.state.targetRotationY += CONFIG.movement.rotateSpeed;
        }
        if (this.keys['e']) {
            Character.state.targetRotationY -= CONFIG.movement.rotateSpeed;
        }

        return { moveX, moveZ };
    }
};
