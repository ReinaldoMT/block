/**
 * Criação e gerenciamento do personagem
 * Responsável por: modelo 3D, animações, estado
 */

const Character = {
    group: null,
    
    // Partes do corpo (para animação e visibilidade)
    parts: {
        head: null,
        hair: null,
        leftEye: null,
        rightEye: null,
        torso: null,
        leftArmGroup: null,
        rightArmGroup: null,
        leftLegGroup: null,
        rightLegGroup: null
    },

    // Estado do personagem
    state: {
        velocityY: 0,
        isJumping: false,
        isMoving: false,
        targetRotationY: 0,
        walkCycle: 0
    },

    /**
     * Cria o personagem e adiciona à cena
     */
    create() {
        this.group = new THREE.Group();
        
        // Materiais
        const materials = this.createMaterials();
        
        // Criar partes do corpo
        this.createHead(materials);
        this.createTorso(materials);
        this.createArms(materials);
        this.createLegs(materials);
        
        return this.group;
    },

    /**
     * Cria os materiais do personagem
     */
    createMaterials() {
        return {
            skin: new THREE.MeshStandardMaterial({ color: 0xFFDBB4, roughness: 0.7 }),
            shirt: new THREE.MeshStandardMaterial({ color: 0x3498DB, roughness: 0.6 }),
            pants: new THREE.MeshStandardMaterial({ color: 0x2C3E50, roughness: 0.6 }),
            shoes: new THREE.MeshStandardMaterial({ color: 0x8B4513, roughness: 0.8 }),
            hair: new THREE.MeshStandardMaterial({ color: 0x4A3728, roughness: 0.9 }),
            eyes: new THREE.MeshStandardMaterial({ color: 0x000000 })
        };
    },

    /**
     * Cria a cabeça, cabelo e olhos
     */
    createHead(materials) {
        // Cabeça
        const headGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
        this.parts.head = new THREE.Mesh(headGeometry, materials.skin);
        this.parts.head.position.y = 1.65;
        this.parts.head.castShadow = true;
        Utils.addEdges(this.parts.head);
        this.group.add(this.parts.head);

        // Cabelo
        const hairGeometry = new THREE.BoxGeometry(0.52, 0.2, 0.52);
        this.parts.hair = new THREE.Mesh(hairGeometry, materials.hair);
        this.parts.hair.position.y = 1.85;
        this.parts.hair.castShadow = true;
        Utils.addEdges(this.parts.hair);
        this.group.add(this.parts.hair);

        // Olhos
        const eyeGeometry = new THREE.BoxGeometry(0.08, 0.08, 0.05);
        
        this.parts.leftEye = new THREE.Mesh(eyeGeometry, materials.eyes);
        this.parts.leftEye.position.set(-0.12, 1.68, 0.26);
        this.group.add(this.parts.leftEye);

        this.parts.rightEye = new THREE.Mesh(eyeGeometry, materials.eyes);
        this.parts.rightEye.position.set(0.12, 1.68, 0.26);
        this.group.add(this.parts.rightEye);
    },

    /**
     * Cria o torso
     */
    createTorso(materials) {
        const torsoGeometry = new THREE.BoxGeometry(0.5, 0.6, 0.3);
        this.parts.torso = new THREE.Mesh(torsoGeometry, materials.shirt);
        this.parts.torso.position.y = 1.1;
        this.parts.torso.castShadow = true;
        Utils.addEdges(this.parts.torso);
        this.group.add(this.parts.torso);
    },

    /**
     * Cria os braços
     */
    createArms(materials) {
        const armGeometry = new THREE.BoxGeometry(0.2, 0.55, 0.2);
        const handGeometry = new THREE.BoxGeometry(0.18, 0.15, 0.18);

        // Braço esquerdo
        this.parts.leftArmGroup = new THREE.Group();
        this.parts.leftArmGroup.position.set(-0.35, 1.35, 0);

        const leftArm = new THREE.Mesh(armGeometry, materials.shirt);
        leftArm.position.set(0, -0.25, 0);
        leftArm.castShadow = true;
        Utils.addEdges(leftArm);
        this.parts.leftArmGroup.add(leftArm);

        const leftHand = new THREE.Mesh(handGeometry, materials.skin);
        leftHand.position.set(0, -0.6, 0);
        leftHand.castShadow = true;
        Utils.addEdges(leftHand);
        this.parts.leftArmGroup.add(leftHand);

        this.group.add(this.parts.leftArmGroup);

        // Braço direito
        this.parts.rightArmGroup = new THREE.Group();
        this.parts.rightArmGroup.position.set(0.35, 1.35, 0);

        const rightArm = new THREE.Mesh(armGeometry, materials.shirt);
        rightArm.position.set(0, -0.25, 0);
        rightArm.castShadow = true;
        Utils.addEdges(rightArm);
        this.parts.rightArmGroup.add(rightArm);

        const rightHand = new THREE.Mesh(handGeometry, materials.skin);
        rightHand.position.set(0, -0.6, 0);
        rightHand.castShadow = true;
        Utils.addEdges(rightHand);
        this.parts.rightArmGroup.add(rightHand);

        this.group.add(this.parts.rightArmGroup);
    },

    /**
     * Cria as pernas
     */
    createLegs(materials) {
        const legGeometry = new THREE.BoxGeometry(0.22, 0.5, 0.25);
        const footGeometry = new THREE.BoxGeometry(0.22, 0.12, 0.32);

        // Perna esquerda
        this.parts.leftLegGroup = new THREE.Group();
        this.parts.leftLegGroup.position.set(-0.13, 0.8, 0);

        const leftLeg = new THREE.Mesh(legGeometry, materials.pants);
        leftLeg.position.set(0, -0.25, 0);
        leftLeg.castShadow = true;
        Utils.addEdges(leftLeg);
        this.parts.leftLegGroup.add(leftLeg);

        const leftFoot = new THREE.Mesh(footGeometry, materials.shoes);
        leftFoot.position.set(0, -0.56, 0.03);
        leftFoot.castShadow = true;
        Utils.addEdges(leftFoot);
        this.parts.leftLegGroup.add(leftFoot);

        this.group.add(this.parts.leftLegGroup);

        // Perna direita
        this.parts.rightLegGroup = new THREE.Group();
        this.parts.rightLegGroup.position.set(0.13, 0.8, 0);

        const rightLeg = new THREE.Mesh(legGeometry, materials.pants);
        rightLeg.position.set(0, -0.25, 0);
        rightLeg.castShadow = true;
        Utils.addEdges(rightLeg);
        this.parts.rightLegGroup.add(rightLeg);

        const rightFoot = new THREE.Mesh(footGeometry, materials.shoes);
        rightFoot.position.set(0, -0.56, 0.03);
        rightFoot.castShadow = true;
        Utils.addEdges(rightFoot);
        this.parts.rightLegGroup.add(rightFoot);

        this.group.add(this.parts.rightLegGroup);
    },

    /**
     * Atualiza animação de caminhada
     */
    updateWalkAnimation() {
        const { speed, legSwing, armSwing } = CONFIG.walkAnimation;
        const { leftLegGroup, rightLegGroup, leftArmGroup, rightArmGroup } = this.parts;

        if (this.state.isMoving && !this.state.isJumping) {
            this.state.walkCycle += speed;

            // Balançar pernas
            leftLegGroup.rotation.x = Math.sin(this.state.walkCycle) * legSwing;
            rightLegGroup.rotation.x = Math.sin(this.state.walkCycle + Math.PI) * legSwing;

            // Balançar braços (oposto às pernas)
            leftArmGroup.rotation.x = Math.sin(this.state.walkCycle + Math.PI) * armSwing;
            rightArmGroup.rotation.x = Math.sin(this.state.walkCycle) * armSwing;
        } else {
            // Voltar à posição neutra suavemente
            leftLegGroup.rotation.x *= 0.8;
            rightLegGroup.rotation.x *= 0.8;
            leftArmGroup.rotation.x *= 0.8;
            rightArmGroup.rotation.x *= 0.8;
        }
    },

    /**
     * Atualiza rotação suave do personagem
     */
    updateRotation() {
        let rotationDiff = this.state.targetRotationY - this.group.rotation.y;
        rotationDiff = Utils.normalizeAngle(rotationDiff);
        this.group.rotation.y += rotationDiff * CONFIG.movement.rotationSmoothing;
    },

    /**
     * Aplica física (gravidade e pulo)
     */
    updatePhysics() {
        const { gravity } = CONFIG.physics;

        this.state.velocityY += gravity;
        this.group.position.y += this.state.velocityY;

        // Colisão com o chão
        if (this.group.position.y <= 0) {
            this.group.position.y = 0;
            this.state.velocityY = 0;
            this.state.isJumping = false;
        }
    },

    /**
     * Faz o personagem pular
     */
    jump() {
        if (!this.state.isJumping && this.group.position.y <= 0.01) {
            this.state.velocityY = CONFIG.physics.jumpForce;
            this.state.isJumping = true;
        }
    },

    /**
     * Reseta posição e estado
     */
    reset() {
        this.group.position.set(0, 0, 0);
        this.group.rotation.set(0, 0, 0);
        this.state.velocityY = 0;
        this.state.isJumping = false;
        this.state.targetRotationY = 0;
    },

    /**
     * Define visibilidade das partes da cabeça (para 1ª pessoa)
     * @param {boolean} visible 
     */
    setHeadVisible(visible) {
        this.parts.leftEye.visible = visible;
        this.parts.rightEye.visible = visible;
        this.parts.hair.visible = visible;
    },

    /**
     * Atualização completa do personagem (chamada a cada frame)
     */
    update() {
        this.updateWalkAnimation();
        this.updateRotation();
        this.updatePhysics();
    }
};
