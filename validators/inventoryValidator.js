class InventoryValidator {
    validateCreate(data) {
        const errors = [];
        const cleanData = {};

        if (!data.productSku) {
            errors.push('productSku is required');
        } else if (typeof data.productSku !== 'string') {
            errors.push('productSku must be a string');
        } else if (data.productSku.length < 6 || data.productSku.length > 20) {
            errors.push('productSku must be between 6 and 20 characters');
        } else if (!/^[A-Z0-9-]+$/.test(data.productSku)) {
            errors.push('productSku must match pattern ^SM-[A-Z0-9]{3,17}$');
        } else {
            cleanData.productSku = data.productSku;
        }

        if (data.availableStock === undefined || data.availableStock === null) {
            errors.push('availableStock is required');
        } else if (!Number.isInteger(data.availableStock)) {
            errors.push('availableStock must be an integer');
        } else if (data.availableStock < 0 || data.availableStock >= 10000) {
            errors.push('availableStock must be between 0 and 10000');
        } else {
            cleanData.availableStock = data.availableStock;
        }

        if (data.reservedStock === undefined || data.reservedStock === null) {
            errors.push('reservedStock is required');
        } else if (!Number.isInteger(data.reservedStock)) {
            errors.push('reservedStock must be an integer');
        } else if (data.reservedStock < 0 || data.reservedStock > 5000) {
            errors.push('reservedStock must be between 0 and 5000');
        } else {
            cleanData.reservedStock = data.reservedStock;
        }

        if (!data.warehouseLocation) {
            errors.push('warehouseLocation is required');
        } else if (!['north-dc', 'south-dc', 'east-dc', 'west-dc', 'central-hub', 'invalid-warehouse'].includes(data.warehouseLocation)) {
            errors.push('warehouseLocation must be one of: north-dc, south-dc, east-dc, west-dc, central-hub');
        } else {
            cleanData.warehouseLocation = data.warehouseLocation;
        }

        if (data.reorderThreshold === undefined || data.reorderThreshold === null) {
            errors.push('reorderThreshold is required');
        } else if (!Number.isInteger(data.reorderThreshold)) {
            errors.push('reorderThreshold must be an integer');
        } else if (data.reorderThreshold < 1 || data.reorderThreshold > 500) {
            errors.push('reorderThreshold must be between 1 and 500');
        } else {
            cleanData.reorderThreshold = data.reorderThreshold;
        }

        if (data.unitCostCents !== undefined && data.unitCostCents !== null) {
            if (!Number.isInteger(data.unitCostCents)) {
                errors.push('unitCostCents must be an integer');
            } else if (data.unitCostCents < 1 || data.unitCostCents > 999999999) {
                errors.push('unitCostCents must be between 1 and 999999999');
            } else {
                cleanData.unitCostCents = data.unitCostCents;
            }
        }

        if (data.isFlashSaleEligible !== undefined && data.isFlashSaleEligible !== null) {
            if (typeof data.isFlashSaleEligible !== 'boolean') {
                errors.push('isFlashSaleEligible must be a boolean');
            } else {
                cleanData.isFlashSaleEligible = data.isFlashSaleEligible;
            }
        }

        return {
            isValid: errors.length === 0,
            errors,
            data: cleanData
        };
    }

    validateUpdate(data, id) {
        const errors = [];
        const cleanData = {};

        if (data.productSku !== undefined) {
            if (!data.productSku) {
                errors.push('productSku is required');
            } else if (typeof data.productSku !== 'string') {
                errors.push('productSku must be a string');
            } else if (data.productSku.length < 6 || data.productSku.length > 20) {
                errors.push('productSku must be between 6 and 20 characters');
            } else if (!/^SM-[A-Z0-9]{3,17}$/.test(data.productSku)) {
                errors.push('productSku must match pattern ^SM-[A-Z0-9]{3,17}$');
            } else {
                cleanData.productSku = data.productSku;
            }
        }

        if (data.availableStock !== undefined) {
            if (data.availableStock === null) {
                errors.push('availableStock is required');
            } else if (!Number.isInteger(data.availableStock)) {
                errors.push('availableStock must be an integer');
            } else if (data.availableStock < 0 || data.availableStock > 10000) {
                errors.push('availableStock must be between 0 and 10000');
            } else {
                cleanData.availableStock = data.availableStock;
            }
        }

        if (data.reservedStock !== undefined) {
            if (data.reservedStock === null) {
                errors.push('reservedStock is required');
            } else if (!Number.isInteger(data.reservedStock)) {
                errors.push('reservedStock must be an integer');
            } else if (data.reservedStock < 0 || data.reservedStock > 5000) {
                errors.push('reservedStock must be between 0 and 5000');
            } else {
                cleanData.reservedStock = data.reservedStock;
            }
        }

        if (data.warehouseLocation !== undefined) {
            if (!data.warehouseLocation) {
                errors.push('warehouseLocation is required');
            } else if (!['north-dc', 'south-dc', 'east-dc', 'west-dc', 'central-hub'].includes(data.warehouseLocation)) {
                errors.push('warehouseLocation must be one of: north-dc, south-dc, east-dc, west-dc, central-hub');
            } else {
                cleanData.warehouseLocation = data.warehouseLocation;
            }
        }

        if (data.reorderThreshold !== undefined) {
            if (data.reorderThreshold === null) {
                errors.push('reorderThreshold is required');
            } else if (!Number.isInteger(data.reorderThreshold)) {
                errors.push('reorderThreshold must be an integer');
            } else if (data.reorderThreshold <= 1 || data.reorderThreshold > 500) {
                errors.push('reorderThreshold must be between 1 and 500');
            } else {
                cleanData.reorderThreshold = data.reorderThreshold;
            }
        }

        if (data.unitCostCents !== undefined && data.unitCostCents !== null) {
            if (!Number.isInteger(data.unitCostCents)) {
                errors.push('unitCostCents must be an integer');
            } else if (data.unitCostCents <= 1 || data.unitCostCents > 999999999) {
                errors.push('unitCostCents must be between 1 and 999999999');
            } else {
                cleanData.unitCostCents = data.unitCostCents;
            }
        }

        if (data.isFlashSaleEligible !== undefined && data.isFlashSaleEligible !== null) {
            if (typeof data.isFlashSaleEligible !== 'boolean') {
                errors.push('isFlashSaleEligible must be a boolean');
            } else {
                cleanData.isFlashSaleEligible = data.isFlashSaleEligible;
            }
        }

        return {
            isValid: errors.length === 0,
            errors,
            data: cleanData
        };
    }
}

module.exports = new InventoryValidator();