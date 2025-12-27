/**
 * World creation and management
 * Responsible for: ground, trees, scenery objects
 */

const World = {
    trees: [],
    collectibleBlocks: [],

    /**
     * Initializes the world
     */
    init() {
        this.createGround();
        this.createGrid();
        this.createTrees();
        return this;
    },

    /**
     * Creates the ground
     */
    createGround() {
        const size = CONFIG.world.groundSize;
        const geometry = new THREE.PlaneGeometry(size, size);
        const material = new THREE.MeshStandardMaterial({
            color: CONFIG.colors.ground,
            roughness: 0.8,
            metalness: 0.2
        });
        
        const ground = new THREE.Mesh(geometry, material);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        
        SceneManager.add(ground);
    },

    /**
     * Creates the reference grid
     */
    createGrid() {
        const { groundSize, gridDivisions } = CONFIG.world;
        const gridHelper = new THREE.GridHelper(
            groundSize, 
            gridDivisions, 
            CONFIG.colors.grid, 
            CONFIG.colors.grid
        );
        gridHelper.position.y = 0.01;
        SceneManager.add(gridHelper);
    },

    /**
     * Creates all trees
     */
    createTrees() {
        CONFIG.trees.positions.forEach(pos => {
            const tree = this.createTree(pos.x, pos.z);
            this.trees.push(tree);
            SceneManager.add(tree);
        });
    },

    /**
     * Creates a tree made of individual blocks
     * @param {number} x - X position
     * @param {number} z - Z position
     * @returns {THREE.Group}
     */
    createTree(x, z) {
        const tree = new THREE.Group();
        const blockSize = CONFIG.trees.blockSize;

        const trunkMaterial = new THREE.MeshStandardMaterial({ 
            color: CONFIG.colors.trunk, 
            roughness: 0.9 
        });
        const leafMaterial = new THREE.MeshStandardMaterial({ 
            color: CONFIG.colors.leaves, 
            roughness: 0.8 
        });

        // Create trunk (4 blocks tall)
        for (let y = 0; y < 4; y++) {
            const block = this.createBlock(
                0, 
                blockSize / 2 + y * blockSize, 
                0, 
                trunkMaterial, 
                'wood'
            );
            tree.add(block);
            this.collectibleBlocks.push(block);
        }

        // Create leaves - bottom layer (5x5 without corners)
        const leafBaseY = 3.5 * blockSize;
        for (let lx = -2; lx <= 2; lx++) {
            for (let lz = -2; lz <= 2; lz++) {
                if (Math.abs(lx) === 2 && Math.abs(lz) === 2) continue;
                const block = this.createBlock(
                    lx * blockSize, 
                    leafBaseY, 
                    lz * blockSize, 
                    leafMaterial, 
                    'leaf'
                );
                tree.add(block);
                this.collectibleBlocks.push(block);
            }
        }

        // Create leaves - middle layer (3x3)
        const leafMidY = 4.5 * blockSize;
        for (let lx = -1; lx <= 1; lx++) {
            for (let lz = -1; lz <= 1; lz++) {
                const block = this.createBlock(
                    lx * blockSize, 
                    leafMidY, 
                    lz * blockSize, 
                    leafMaterial, 
                    'leaf'
                );
                tree.add(block);
                this.collectibleBlocks.push(block);
            }
        }

        // Create leaves - top (1 block)
        const leafTopY = 5.5 * blockSize;
        const topBlock = this.createBlock(0, leafTopY, 0, leafMaterial, 'leaf');
        tree.add(topBlock);
        this.collectibleBlocks.push(topBlock);

        tree.position.set(x, 0, z);
        tree.userData.collisionRadius = CONFIG.trees.collisionRadius;

        return tree;
    },

    /**
     * Creates an individual collectible block
     * @param {number} x - Local X position
     * @param {number} y - Local Y position
     * @param {number} z - Local Z position
     * @param {THREE.Material} material - Block material
     * @param {string} type - Block type ('wood' or 'leaf')
     * @returns {THREE.Mesh}
     */
    createBlock(x, y, z, material, type) {
        const geometry = new THREE.BoxGeometry(
            CONFIG.trees.blockSize,
            CONFIG.trees.blockSize,
            CONFIG.trees.blockSize
        );
        const block = new THREE.Mesh(geometry, material.clone());
        block.position.set(x, y, z);
        block.castShadow = true;
        block.receiveShadow = true;
        block.userData.isCollectible = true;
        block.userData.blockType = type;
        Utils.addEdges(block);
        return block;
    },

    /**
     * Checks tree collision and returns resolved position
     * @param {number} currentX - Current X position
     * @param {number} currentZ - Current Z position
     * @param {number} newX - Desired new X position
     * @param {number} newZ - Desired new Z position
     * @returns {{x: number, z: number}}
     */
    resolveCollision(currentX, currentZ, newX, newZ) {
        const playerRadius = CONFIG.collection.playerRadius;
        let resolvedX = newX;
        let resolvedZ = newZ;

        for (const tree of this.trees) {
            const treeX = tree.position.x;
            const treeZ = tree.position.z;
            const treeRadius = tree.userData.collisionRadius;
            const minDistance = playerRadius + treeRadius;

            const dx = resolvedX - treeX;
            const dz = resolvedZ - treeZ;
            const distance = Math.sqrt(dx * dx + dz * dz);

            if (distance < minDistance) {
                const pushDistance = minDistance - distance;
                const angle = Math.atan2(dz, dx);
                resolvedX += Math.cos(angle) * pushDistance;
                resolvedZ += Math.sin(angle) * pushDistance;
            }
        }

        return { x: resolvedX, z: resolvedZ };
    },

    /**
     * Removes a block from the world
     * @param {THREE.Mesh} block 
     */
    removeBlock(block) {
        if (block.parent) {
            block.parent.remove(block);
        }
        
        const index = this.collectibleBlocks.indexOf(block);
        if (index > -1) {
            this.collectibleBlocks.splice(index, 1);
        }
    }
};
