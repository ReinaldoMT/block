/**
 * Controls System
 * Responsible for: keyboard and mouse input
 */

const Controls = {
    keys: {},
    isDragging: false,
    isRotatingCamera: false,
    previousMousePosition: { x: 0, y: 0 },
    mousePosition: { x: 0, y: 0 },

    // Raycaster for click detection
    raycaster: new THREE.Raycaster(),
    mouse: new THREE.Vector2(),

    /**
     * Initializes all control listeners
     */
    init() {
        this.setupKeyboard();
        this.setupMouse();
        this.setupCrosshair();
        return this;
    },

    /**
     * Sets up keyboard events
     */
    setupKeyboard() {
        document.addEventListener('keydown', (e) => this.onKeyDown(e));
        document.addEventListener('keyup', (e) => this.onKeyUp(e));
    },

    /**
     * Key pressed handler
     */
    onKeyDown(e) {
        this.keys[e.key.toLowerCase()] = true;
        this.keys[e.code] = true;

        // Jump
        if (e.code === 'Space' || e.key === ' ') {
            Character.jump();
        }

        // Reset
        if (e.key.toLowerCase() === 'r') {
            Character.reset();
        }

        // Toggle camera
        if (e.code === 'F1') {
            CameraController.toggleMode();
        }

        e.preventDefault();
    },

    /**
     * Key released handler
     */
    onKeyUp(e) {
        this.keys[e.key.toLowerCase()] = false;
        this.keys[e.code] = false;
    },

    /**
     * Sets up mouse events
     */
    setupMouse() {
        const canvas = SceneManager.renderer.domElement;

        // Middle button to drag
        canvas.addEventListener('mousedown', (e) => this.onMouseDown(e));
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
        document.addEventListener('mouseup', (e) => this.onMouseUp(e));

        // Scroll to zoom
        canvas.addEventListener('wheel', (e) => {
            CameraController.zoom(e.deltaY);
            e.preventDefault();
        }, { passive: false });

        // Block context menu
        canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    },

    /**
     * Mouse pressed handler
     */
    onMouseDown(e) {
        // Middle button - drag character
        if (e.button === 1) {
            this.isDragging = true;
            this.previousMousePosition = { x: e.clientX, y: e.clientY };
        }
        
        // Right button - rotate camera
        if (e.button === 2) {
            this.isRotatingCamera = true;
            this.previousMousePosition = { x: e.clientX, y: e.clientY };
        }

        // Left button - collect block
        if (e.button === 0) {
            this.collectBlock(e);
        }
    },

    /**
     * Mouse movement handler
     */
    onMouseMove(e) {
        // Update mouse position
        this.mousePosition = { x: e.clientX, y: e.clientY };

        const deltaX = e.clientX - this.previousMousePosition.x;
        const deltaY = e.clientY - this.previousMousePosition.y;

        // Drag character
        if (this.isDragging) {
            this.handleDrag(deltaX, deltaY);
        }

        // Rotate camera
        if (this.isRotatingCamera) {
            CameraController.rotate(deltaX, deltaY);
        }

        this.previousMousePosition = { x: e.clientX, y: e.clientY };
    },

    /**
     * Mouse released handler
     */
    onMouseUp(e) {
        if (e.button === 1) this.isDragging = false;
        if (e.button === 2) this.isRotatingCamera = false;
    },

    /**
     * Processes character dragging
     */
    handleDrag(deltaX, deltaY) {
        const character = Character.group;
        let newX = character.position.x + deltaX * 0.02;
        let newZ = character.position.z + deltaY * 0.02;

        // Resolve collision
        const resolved = World.resolveCollision(
            character.position.x,
            character.position.z,
            newX,
            newZ
        );

        character.position.x = resolved.x;
        character.position.z = resolved.z;

        // Rotate towards movement direction
        if (Math.abs(deltaX) > 1 || Math.abs(deltaY) > 1) {
            Character.state.targetRotationY = Math.atan2(deltaX, deltaY);
        }

        // Limit position
        const limit = CONFIG.world.boundaryLimit;
        character.position.x = Utils.clamp(character.position.x, -limit, limit);
        character.position.z = Utils.clamp(character.position.z, -limit, limit);
    },

    /**
     * Sets up the crosshair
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
     * Attempts to collect a block at mouse position
     */
    collectBlock(event) {
        // Calculate normalized mouse position
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Set up raycaster
        this.raycaster.setFromCamera(this.mouse, SceneManager.camera);

        // Check intersections with blocks
        const intersects = this.raycaster.intersectObjects(World.collectibleBlocks, false);

        if (intersects.length > 0) {
            const hitBlock = intersects[0].object;
            const distance = intersects[0].distance;

            // Check maximum distance
            if (distance < CONFIG.collection.maxDistance && hitBlock.userData.isCollectible) {
                // Add to inventory
                Inventory.add(hitBlock.userData.blockType);
                
                // Remove from world
                World.removeBlock(hitBlock);
            }
        }
    },

    /**
     * Processes character movement based on keys
     * @returns {{moveX: number, moveZ: number}}
     */
    getMovementInput() {
        const speed = CONFIG.movement.speed;
        let moveX = 0;
        let moveZ = 0;

        if (CameraController.isFirstPerson) {
            // Movement relative to character direction
            let forward = 0;
            let strafe = 0;

            if (this.keys['arrowup'] || this.keys['w']) forward += speed;
            if (this.keys['arrowdown'] || this.keys['s']) forward -= speed;
            if (this.keys['arrowleft'] || this.keys['a']) strafe += speed;
            if (this.keys['arrowright'] || this.keys['d']) strafe -= speed;

            // Convert to global coordinates
            const rotation = Character.group.rotation.y;
            moveX = Math.sin(rotation) * forward + Math.sin(rotation + Math.PI/2) * strafe;
            moveZ = Math.cos(rotation) * forward + Math.cos(rotation + Math.PI/2) * strafe;
        } else {
            // Movement in global coordinates
            if (this.keys['arrowleft'] || this.keys['a']) moveX -= speed;
            if (this.keys['arrowright'] || this.keys['d']) moveX += speed;
            if (this.keys['arrowup'] || this.keys['w']) moveZ -= speed;
            if (this.keys['arrowdown'] || this.keys['s']) moveZ += speed;
        }

        // Manual rotation
        if (this.keys['q']) {
            Character.state.targetRotationY += CONFIG.movement.rotateSpeed;
        }
        if (this.keys['e']) {
            Character.state.targetRotationY -= CONFIG.movement.rotateSpeed;
        }

        return { moveX, moveZ };
    }
};
