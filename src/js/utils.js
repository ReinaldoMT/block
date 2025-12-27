/**
 * Utilitários compartilhados
 * Funções auxiliares usadas em vários módulos
 */

const Utils = {
    /**
     * Adiciona bordas pretas a um mesh
     * @param {THREE.Mesh} mesh - O mesh para adicionar bordas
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
     * Limita um valor entre min e max
     * @param {number} value - Valor a limitar
     * @param {number} min - Valor mínimo
     * @param {number} max - Valor máximo
     * @returns {number}
     */
    clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    },

    /**
     * Normaliza um ângulo para estar entre -PI e PI
     * @param {number} angle - Ângulo em radianos
     * @returns {number}
     */
    normalizeAngle(angle) {
        while (angle > Math.PI) angle -= Math.PI * 2;
        while (angle < -Math.PI) angle += Math.PI * 2;
        return angle;
    },

    /**
     * Calcula distância 2D entre dois pontos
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
     * Interpola linearmente entre dois valores
     * @param {number} a - Valor inicial
     * @param {number} b - Valor final
     * @param {number} t - Fator de interpolação (0-1)
     * @returns {number}
     */
    lerp(a, b, t) {
        return a + (b - a) * t;
    }
};
