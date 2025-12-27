/**
 * Sistema de Inventário
 * Responsável por: contagem de itens, UI do inventário
 */

const Inventory = {
    items: {
        wood: 0,
        leaf: 0
    },

    /**
     * Adiciona um item ao inventário
     * @param {string} type - Tipo do item ('wood' ou 'leaf')
     * @param {number} amount - Quantidade a adicionar
     */
    add(type, amount = 1) {
        if (this.items.hasOwnProperty(type)) {
            this.items[type] += amount;
            this.updateUI();
        }
    },

    /**
     * Remove um item do inventário
     * @param {string} type - Tipo do item
     * @param {number} amount - Quantidade a remover
     * @returns {boolean} - Se foi possível remover
     */
    remove(type, amount = 1) {
        if (this.items[type] >= amount) {
            this.items[type] -= amount;
            this.updateUI();
            return true;
        }
        return false;
    },

    /**
     * Retorna quantidade de um item
     * @param {string} type 
     * @returns {number}
     */
    getCount(type) {
        return this.items[type] || 0;
    },

    /**
     * Atualiza a UI do inventário
     */
    updateUI() {
        const element = document.getElementById('inventory');
        if (element) {
            element.textContent = `🪵 Madeira: ${this.items.wood} | 🍃 Folhas: ${this.items.leaf}`;
        }
    },

    /**
     * Reseta o inventário
     */
    reset() {
        this.items.wood = 0;
        this.items.leaf = 0;
        this.updateUI();
    }
};
