const inventoryStore = require('../models/inventoryStore');

class TestHelpers {
    static resetDatabase() {
        inventoryStore.reset();
    }

    static generateValidInventoryData(overrides = {}) {
        const baseData = {
            productSku: 'SM-ABC123',
            availableStock: 100,
            reservedStock: 10,
            warehouseLocation: 'north-dc',
            reorderThreshold: 25,
            unitCostCents: 1999,
            isFlashSaleEligible: true
        };
        return { ...baseData, ...overrides };
    }

    static generateInvalidSkuData() {
        return {
            productSku: 'INVALID-SKU',
            availableStock: 100,
            reservedStock: 10,
            warehouseLocation: 'north-dc',
            reorderThreshold: 25
        };
    }

    static generateOutOfRangeStockData() {
        return {
            productSku: 'SM-XYZ789',
            availableStock: 15000,
            reservedStock: 10,
            warehouseLocation: 'south-dc',
            reorderThreshold: 25
        };
    }

    static generateInvalidWarehouseData() {
        return {
            productSku: 'SM-DEF456',
            availableStock: 100,
            reservedStock: 10,
            warehouseLocation: 'invalid-warehouse',
            reorderThreshold: 25
        };
    }

    static generateMissingRequiredFieldsData() {
        return {
            unitCostCents: 1999,
            isFlashSaleEligible: false
        };
    }

    static createTestInventory(data = {}) {
        const validData = this.generateValidInventoryData(data);
        return inventoryStore.create(validData);
    }
}

module.exports = TestHelpers;