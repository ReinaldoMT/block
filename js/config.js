/**
 * Configurações globais do jogo
 * Altere estes valores para ajustar o comportamento do jogo
 */

const CONFIG = {
    // Movimento do personagem
    movement: {
        speed: 0.15,          // Velocidade de movimento
        rotateSpeed: 0.05,    // Velocidade de rotação
        rotationSmoothing: 0.15  // Suavização da rotação (0-1)
    },

    // Física
    physics: {
        gravity: -0.02,       // Força da gravidade
        jumpForce: 0.3        // Força do pulo
    },

    // Câmera
    camera: {
        fov: 75,              // Campo de visão
        near: 0.1,            // Plano próximo
        far: 1000,            // Plano distante
        initialDistance: 8,   // Distância inicial (3ª pessoa)
        minDistance: 3,       // Zoom mínimo
        maxDistance: 20,      // Zoom máximo
        initialHeight: 5,     // Altura inicial
        minHeight: 2,         // Altura mínima
        maxHeight: 15,        // Altura máxima
        firstPersonHeight: 1.7  // Altura da câmera em 1ª pessoa
    },

    // Mundo
    world: {
        groundSize: 50,       // Tamanho do chão
        gridDivisions: 50,    // Divisões da grade
        boundaryLimit: 24     // Limite de movimento
    },

    // Árvores
    trees: {
        blockSize: 0.8,       // Tamanho do bloco
        collisionRadius: 0.9, // Raio de colisão
        positions: [
            { x: 5, z: 5 }, { x: -6, z: 4 }, { x: 8, z: -3 },
            { x: -4, z: -7 }, { x: 3, z: -8 }, { x: -8, z: -2 },
            { x: 10, z: 8 }, { x: -10, z: 10 }, { x: 12, z: -10 },
            { x: -5, z: 12 }, { x: 7, z: 12 }, { x: -12, z: -8 },
            { x: 15, z: 3 }, { x: -15, z: -5 }, { x: 0, z: 15 },
            { x: -18, z: 0 }, { x: 18, z: -12 }, { x: -8, z: 18 },
            { x: 14, z: -18 }, { x: -20, z: 15 }
        ]
    },

    // Coleta
    collection: {
        maxDistance: 6,       // Distância máxima de coleta
        playerRadius: 0.4     // Raio de colisão do jogador
    },

    // Animação de caminhada
    walkAnimation: {
        speed: 0.3,
        legSwing: 0.6,
        armSwing: 0.4
    },

    // Cores
    colors: {
        sky: 0x87CEEB,
        ground: 0x228B22,
        grid: 0x006400,
        trunk: 0x8B4513,
        leaves: 0x228B22
    }
};

// Exportar para uso em módulos ES6 (se necessário no futuro)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
