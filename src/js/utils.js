/**
 * Shared utilities
 * Helper functions used across multiple modules
 */

const Utils = {
    /**
     * Adds black edges to a mesh
     * @param {THREE.Mesh} mesh - The mesh to add edges to
     */
    addEdges(mesh) {
        const edges = new THREE.EdgesGeometry(mesh.geometry);
        const lineMaterial = new THREE.LineBasicMaterial({ 
            color: 0x000000, 
            linewidth: 2 
        });
        const edgeLines = new THREE.LineSegments(edges, lineMaterial);
        mesh.add(edgeLines);
    },

    /**
     * Clamps a value between min and max
     * @param {number} value - Value to clamp
     * @param {number} min - Minimum value
     * @param {number} max - Maximum value
     * @returns {number}
     */
    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    },

    /**
     * Normalizes an angle to be between -PI and PI
     * @param {number} angle - Angle in radians
     * @returns {number}
     */
    normalizeAngle(angle) {
        while (angle > Math.PI) angle -= Math.PI * 2;
        while (angle < -Math.PI) angle += Math.PI * 2;
        return angle;
    },

    /**
     * Calculates 2D distance between two points
     * @param {number} x1 
     * @param {number} z1 
     * @param {number} x2 
     * @param {number} z2 
     * @returns {number}
     */
    distance2D(x1, z1, x2, z2) {
        const dx = x1 - x2;
        const dz = z1 - z2;
        return Math.sqrt(dx * dx + dz * dz);
    },

    /**
     * Linearly interpolates between two values
     * @param {number} a - Start value
     * @param {number} b - End value
     * @param {number} t - Interpolation factor (0-1)
     * @returns {number}
     */
    lerp(a, b, t) {
        return a + (b - a) * t;
    }
};
