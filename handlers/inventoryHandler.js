const inventoryStore = require('../models/inventoryStore');
const inventoryValidator = require('../validators/inventoryValidator');

class InventoryHandler {
    async getAllInventorys(req, res) {
        try {
            const inventorys = inventoryStore.getAll();
            res.status(200).json({ data: inventorys });
        } catch (error) {
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async getInventoryById(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(404).json({ error: 'Resource not found' });
            }

            const inventory = inventoryStore.getById(id);
            if (!inventory) {
                return res.status(404).json({ error: 'Resource not found' });
            }

            res.status(200).json({ data: inventory });
        } catch (error) {
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async createInventory(req, res) {
        try {
            const validation = inventoryValidator.validateCreate(req.body);
            if (!validation.isValid) {
                return res.status(400).json({
                    error: 'Validation failed',
                    errors: validation.errors
                });
            }

            const inventory = inventoryStore.create(validation.data);
            res.status(201).json({ data: inventory });
        } catch (error) {
            if (error.message === 'Product SKU already exists') {
                return res.status(400).json({
                    error: 'Validation failed',
                    errors: ['Product SKU already exists']
                });
            }
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async updateInventory(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(404).json({ error: 'Resource not found' });
            }

            const existingInventory = inventoryStore.getById(id);
            if (!existingInventory) {
                return res.status(404).json({ error: 'Resource not found' });
            }

            const validation = inventoryValidator.validateUpdate(req.body, id);
            if (!validation.isValid) {
                return res.status(400).json({
                    error: 'Validation failed',
                    errors: validation.errors
                });
            }

            const updatedInventory = inventoryStore.update(id, validation.data);
            res.status(200).json({ data: updatedInventory });
        } catch (error) {
            if (error.message === 'Product SKU already exists') {
                return res.status(400).json({
                    error: 'Validation failed',
                    errors: ['Product SKU already exists']
                });
            }
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    async deleteInventory(req, res) {
        try {
            const id = parseInt(req.params.id);
            if (isNaN(id)) {
                return res.status(404).json({ error: 'Resource not found' });
            }

            const deleted = inventoryStore.delete(id);
            if (!deleted) {
                return res.status(404).json({ error: 'Resource not found' });
            }

            res.status(200).json({ message: 'Deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}

module.exports = new InventoryHandler();