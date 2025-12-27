/**
 * Global game configuration
 * Change these values to adjust game behavior
 */

const CONFIG = {
    // Character movement
    movement: {
        speed: 0.15,          // Movement speed
        rotateSpeed: 0.05,    // Rotation speed
        rotationSmoothing: 0.15  // Rotation smoothing (0-1)
    },

    // Physics
    physics: {
        gravity: -0.02,       // Gravity force
        jumpForce: 0.3        // Jump force
    },

    // Camera
    camera: {
        fov: 75,              // Field of view
        near: 0.1,            // Near plane
        far: 1000,            // Far plane
        initialDistance: 8,   // Initial distance (3rd person)
        minDistance: 3,       // Minimum zoom
        maxDistance: 20,      // Maximum zoom
        initialHeight: 5,     // Initial height
        minHeight: 2,         // Minimum height
        maxHeight: 15,        // Maximum height
        firstPersonHeight: 1.7  // Camera height in 1st person
    },

    // World
    world: {
        groundSize: 50,       // Ground size
        gridDivisions: 50,    // Grid divisions
        boundaryLimit: 24     // Movement boundary limit
    },

    // Trees
    trees: {
        blockSize: 0.8,       // Block size
        collisionRadius: 0.9, // Collision radius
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

    // Collection
    collection: {
        maxDistance: 6,       // Maximum collection distance
        playerRadius: 0.4     // Player collision radius
    },

    // Walk animation
    walkAnimation: {
        speed: 0.3,
        legSwing: 0.6,
        armSwing: 0.4
    },

    // Colors
    colors: {
        sky: 0x87CEEB,
        ground: 0x228B22,
        grid: 0x006400,
        trunk: 0x8B4513,
        leaves: 0x228B22
    }
};

// Export for ES6 modules (if needed in the future)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
