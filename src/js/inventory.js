/**
 * Inventory System
 * Responsible for: item counting, inventory UI
 */

const Inventory = {
    items: {
        wood: 0,
        leaf: 0
    },

    /**
     * Adds an item to inventory
     * @param {string} type - Item type ('wood' or 'leaf')
     * @param {number} amount - Amount to add
     */
    add(type, amount = 1) {
        if (this.items.hasOwnProperty(type)) {
            this.items[type] += amount;
            this.updateUI();
        }
    },

    /**
     * Removes an item from inventory
     * @param {string} type - Item type
     * @param {number} amount - Amount to remove
     * @returns {boolean} - Whether removal was successful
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
     * Returns item count
     * @param {string} type 
     * @returns {number}
     */
    getCount(type) {
        return this.items[type] || 0;
    },

    /**
     * Updates the inventory UI
     */
    updateUI() {
        const element = document.getElementById('inventory');
        if (element) {
            element.textContent = `🪵 Madeira: ${this.items.wood} | 🍃 Folhas: ${this.items.leaf}`;
        }
    },

    /**
     * Resets the inventory
     */
    reset() {
        this.items.wood = 0;
        this.items.leaf = 0;
        this.updateUI();
    }
};
