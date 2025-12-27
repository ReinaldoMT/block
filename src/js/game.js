/**
 * Main Game Loop
 * Responsible for: initialization, game loop, UI
 */

const Game = {
    /**
     * Initializes the game
     */
    init() {
        // Initialize systems
        SceneManager.init();
        World.init();
        Controls.init();

        // Create and add character
        const character = Character.create();
        SceneManager.add(character);

        // Initialize UI
        this.updatePositionDisplay();
        Inventory.updateUI();

        // Start loop
        this.animate();

        console.log('🎮 Game initialized successfully!');
    },

    /**
     * Main animation loop
     */
    animate() {
        requestAnimationFrame(() => this.animate());

        // Process movement input
        const { moveX, moveZ } = Controls.getMovementInput();

        // Apply movement
        this.applyMovement(moveX, moveZ);

        // Update character
        Character.update();

        // Update camera
        CameraController.update(Character.group);

        // Update UI
        this.updatePositionDisplay();

        // Render
        SceneManager.render();
    },

    /**
     * Applies movement to character with collision
     * @param {number} moveX 
     * @param {number} moveZ 
     */
    applyMovement(moveX, moveZ) {
        const character = Character.group;
        const limit = CONFIG.world.boundaryLimit;

        // Calculate new position
        let newX = character.position.x + moveX;
        let newZ = character.position.z + moveZ;

        // Resolve collision
        const resolved = World.resolveCollision(
            character.position.x,
            character.position.z,
            newX,
            newZ
        );

        // Apply movement
        character.position.x = Utils.clamp(resolved.x, -limit, limit);
        character.position.z = Utils.clamp(resolved.z, -limit, limit);

        // Update state
        Character.state.isMoving = (moveX !== 0 || moveZ !== 0) || Controls.isDragging;

        // Update target rotation (only in third person)
        if (!CameraController.isFirstPerson && (moveX !== 0 || moveZ !== 0)) {
            Character.state.targetRotationY = Math.atan2(moveX, moveZ);
        }
    },

    /**
     * Updates position display
     */
    updatePositionDisplay() {
        const positionDiv = document.getElementById('position');
        if (positionDiv) {
            const pos = Character.group.position;
            positionDiv.textContent = `Posição: X: ${pos.x.toFixed(2)} | Y: ${pos.y.toFixed(2)} | Z: ${pos.z.toFixed(2)}`;
        }
    }
};

// Iniciar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    Game.init();
});
