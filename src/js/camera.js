/**
 * Camera System
 * Responsible for: camera modes, positioning, zoom
 */

const CameraController = {
    isFirstPerson: false,
    distance: CONFIG.camera.initialDistance,
    angle: Math.PI / 4,
    height: CONFIG.camera.initialHeight,
    pitch: 0,

    /**
     * Toggles between first and third person
     */
    toggleMode() {
        this.isFirstPerson = !this.isFirstPerson;
        this.updateModeUI();
        
        // Update character head visibility
        Character.setHeadVisible(!this.isFirstPerson);
    },

    /**
     * Updates camera mode UI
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
     * Adjusts camera zoom
     * @param {number} delta - Zoom amount (positive = zoom out)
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
     * Rotates the camera (third person)
     * @param {number} deltaX - Horizontal movement
     * @param {number} deltaY - Vertical movement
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
     * Updates camera position based on character
     * @param {THREE.Group} target - The character to follow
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
     * Updates camera in first person
     */
    updateFirstPerson(camera, target) {
        const headHeight = CONFIG.camera.firstPersonHeight;
        const lookDistance = 10;

        // Camera position at head
        camera.position.x = target.position.x + Math.sin(target.rotation.y) * 0.1;
        camera.position.y = target.position.y + headHeight;
        camera.position.z = target.position.z + Math.cos(target.rotation.y) * 0.1;

        // Look in the direction the character is facing
        const lookAtX = target.position.x + Math.sin(target.rotation.y) * lookDistance;
        const lookAtY = target.position.y + headHeight + Math.sin(this.pitch) * lookDistance;
        const lookAtZ = target.position.z + Math.cos(target.rotation.y) * lookDistance;
        camera.lookAt(lookAtX, lookAtY, lookAtZ);
    },

    /**
     * Updates camera in third person
     */
    updateThirdPerson(camera, target) {
        camera.position.x = target.position.x + Math.cos(this.angle) * this.distance;
        camera.position.z = target.position.z + Math.sin(this.angle) * this.distance;
        camera.position.y = this.height;
        camera.lookAt(target.position.clone().add(new THREE.Vector3(0, 1, 0)));
    }
};
