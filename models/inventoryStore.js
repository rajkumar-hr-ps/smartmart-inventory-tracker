class InventoryStore {
    constructor() {
        this.inventorys = [];
        this.nextId = 1;
    }

    getAll() {
        return [...this.inventorys];
    }

    getById(id) {
        return this.inventorys.find(inventory => inventory.id === id);
    }

    create(data) {
        const existingBySku = this.inventorys.find(inventory => inventory.productSku === data.productSku);
        if (existingBySku) {
            throw new Error('Product SKU already exists');
        }

        const inventory = {
            id: this.nextId++,
            ...data
        };
        
        this.inventorys.push(inventory);
        return { ...inventory };
    }

    update(id, data) {
        const index = this.inventorys.findIndex(inventory => inventory.id === id);
        if (index === -1) {
            return null;
        }

        if (data.productSku) {
            const existingBySku = this.inventorys.find(inventory => inventory.productSku === data.productSku && inventory.id !== id);
            if (existingBySku) {
                throw new Error('Product SKU already exists');
            }
        }

        this.inventorys[index] = { ...this.inventorys[index], ...data };
        return { ...this.inventorys[index] };
    }

    delete(id) {
        const index = this.inventorys.findIndex(inventory => inventory.id === id);
        if (index === -1) {
            return false;
        }

        this.inventorys.splice(index, 1);
        return true;
    }

    reset() {
        this.inventorys = [];
        this.nextId = 1;
    }
}

module.exports = new InventoryStore();