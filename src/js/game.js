/**
 * Loop Principal do Jogo
 * Responsável por: inicialização, game loop, UI
 */

const Game = {
    /**
     * Inicializa o jogo
     */
    init() {
        // Inicializar sistemas
        SceneManager.init();
        World.init();
        Controls.init();

        // Criar e adicionar personagem
        const character = Character.create();
        SceneManager.add(character);

        // Inicializar UI
        this.updatePositionDisplay();
        Inventory.updateUI();

        // Iniciar loop
        this.animate();

        console.log('🎮 Jogo inicializado com sucesso!');
    },

    /**
     * Loop principal de animação
     */
    animate() {
        requestAnimationFrame(() => this.animate());

        // Processar input de movimento
        const { moveX, moveZ } = Controls.getMovementInput();

        // Aplicar movimento
        this.applyMovement(moveX, moveZ);

        // Atualizar personagem
        Character.update();

        // Atualizar câmera
        CameraController.update(Character.group);

        // Atualizar UI
        this.updatePositionDisplay();

        // Renderizar
        SceneManager.render();
    },

    /**
     * Aplica movimento ao personagem com colisão
     * @param {number} moveX 
     * @param {number} moveZ 
     */
    applyMovement(moveX, moveZ) {
        const character = Character.group;
        const limit = CONFIG.world.boundaryLimit;

        // Calcular nova posição
        let newX = character.position.x + moveX;
        let newZ = character.position.z + moveZ;

        // Resolver colisão
        const resolved = World.resolveCollision(
            character.position.x,
            character.position.z,
            newX,
            newZ
        );

        // Aplicar movimento
        character.position.x = Utils.clamp(resolved.x, -limit, limit);
        character.position.z = Utils.clamp(resolved.z, -limit, limit);

        // Atualizar estado
        Character.state.isMoving = (moveX !== 0 || moveZ !== 0) || Controls.isDragging;

        // Atualizar rotação alvo (apenas em terceira pessoa)
        if (!CameraController.isFirstPerson && (moveX !== 0 || moveZ !== 0)) {
            Character.state.targetRotationY = Math.atan2(moveX, moveZ);
        }
    },

    /**
     * Atualiza display de posição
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
