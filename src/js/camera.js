/**
 * Sistema de Câmera
 * Responsável por: modos de câmera, posicionamento, zoom
 */

const CameraController = {
    isFirstPerson: false,
    distance: CONFIG.camera.initialDistance,
    angle: Math.PI / 4,
    height: CONFIG.camera.initialHeight,
    pitch: 0,

    /**
     * Alterna entre primeira e terceira pessoa
     */
    toggleMode() {
        this.isFirstPerson = !this.isFirstPerson;
        this.updateModeUI();
        
        // Atualiza visibilidade da cabeça do personagem
        Character.setHeadVisible(!this.isFirstPerson);
    },

    /**
     * Atualiza UI do modo de câmera
     */
    updateModeUI() {
        const modeDiv = document.getElementById('camera-mode');
        if (modeDiv) {
            if (this.isFirstPerson) {
                modeDiv.textContent = '🎥 Câmera: 1ª Pessoa';
                modeDiv.style.color = '#2196F3';
            } else {
                modeDiv.textContent = '🎥 Câmera: 3ª Pessoa';
                modeDiv.style.color = '#FF9800';
            }
        }
    },

    /**
     * Ajusta o zoom da câmera
     * @param {number} delta - Quantidade de zoom (positivo = afastar)
     */
    zoom(delta) {
        this.distance += delta * 0.01;
        this.distance = Utils.clamp(
            this.distance,
            CONFIG.camera.minDistance,
            CONFIG.camera.maxDistance
        );
    },

    /**
     * Rotaciona a câmera (terceira pessoa)
     * @param {number} deltaX - Movimento horizontal
     * @param {number} deltaY - Movimento vertical
     */
    rotate(deltaX, deltaY) {
        this.angle += deltaX * 0.01;
        this.height += deltaY * 0.05;
        this.height = Utils.clamp(
            this.height,
            CONFIG.camera.minHeight,
            CONFIG.camera.maxHeight
        );
    },

    /**
     * Atualiza posição da câmera baseado no personagem
     * @param {THREE.Group} target - O personagem a seguir
     */
    update(target) {
        const camera = SceneManager.camera;

        if (this.isFirstPerson) {
            this.updateFirstPerson(camera, target);
        } else {
            this.updateThirdPerson(camera, target);
        }
    },

    /**
     * Atualiza câmera em primeira pessoa
     */
    updateFirstPerson(camera, target) {
        const headHeight = CONFIG.camera.firstPersonHeight;
        const lookDistance = 10;

        // Posição da câmera na cabeça
        camera.position.x = target.position.x + Math.sin(target.rotation.y) * 0.1;
        camera.position.y = target.position.y + headHeight;
        camera.position.z = target.position.z + Math.cos(target.rotation.y) * 0.1;

        // Olhar na direção que o personagem está virado
        const lookAtX = target.position.x + Math.sin(target.rotation.y) * lookDistance;
        const lookAtY = target.position.y + headHeight + Math.sin(this.pitch) * lookDistance;
        const lookAtZ = target.position.z + Math.cos(target.rotation.y) * lookDistance;
        camera.lookAt(lookAtX, lookAtY, lookAtZ);
    },

    /**
     * Atualiza câmera em terceira pessoa
     */
    updateThirdPerson(camera, target) {
        camera.position.x = target.position.x + Math.cos(this.angle) * this.distance;
        camera.position.z = target.position.z + Math.sin(this.angle) * this.distance;
        camera.position.y = this.height;
        camera.lookAt(target.position.clone().add(new THREE.Vector3(0, 1, 0)));
    }
};
