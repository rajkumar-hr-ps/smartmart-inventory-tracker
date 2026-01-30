# Solution Guide - SmartMart Inventory Tracker

## Bug Summary

| Bug ID | File | Type | Test Affected |
|--------|------|------|---------------|
| BUG-001 | validators/inventoryValidator.js | wrong_pattern_validation | POST /inventorys - should return validation error when productSku pattern is invalid |
| BUG-002 | validators/inventoryValidator.js | boundary_off_by_one | POST /inventorys - should return validation error when availableStock exceeds maximum |
| BUG-003 | validators/inventoryValidator.js | wrong_enum_validation | POST /inventorys - should return validation error when warehouseLocation is invalid |
| BUG-004 | handlers/inventoryHandler.js | wrong_status_code | POST /inventorys - should return validation error when required fields are missing |
| BUG-005 | handlers/inventoryHandler.js | wrong_status_code | GET /inventorys/:id - should return not found when id is not a valid integer |
| BUG-006 | handlers/inventoryHandler.js | wrong_status_code | GET /inventorys/:id - should return not found when inventory does not exist |
| BUG-007 | validators/inventoryValidator.js | boundary_off_by_one | PUT /inventorys/:id - should handle edge case with zero stock values |
| BUG-008 | validators/inventoryValidator.js | boundary_off_by_one | PUT /inventorys/:id - should handle edge case with maximum allowed values |
| BUG-009 | models/inventoryStore.js | missing_module_export | POST /inventorys - should return validation error when duplicate productSku is used |
| BUG-010 | models/inventoryStore.js | wrong_initial_data | GET /inventorys - should return empty array when no inventory items exist |

---

## Detailed Fixes

### BUG-001: SKU Pattern Validation
**File:** validators/inventoryValidator.js  
**Line:** 13

**Buggy Code:**
```javascript
} else if (!/^[A-Z0-9-]+$/.test(data.productSku)) {
```

**Fixed Code:**
```javascript
} else if (!/^SM-[A-Z0-9]{3,17}$/.test(data.productSku)) {
```

**Explanation:**
The regex pattern was too permissive and didn't enforce the required SM- prefix format. The correct pattern ensures SKUs start with "SM-" followed by 3-17 alphanumeric characters.

---

### BUG-002: Available Stock Maximum Boundary
**File:** validators/inventoryValidator.js  
**Line:** 23

**Buggy Code:**
```javascript
} else if (data.availableStock < 0 || data.availableStock >= 10000) {
```

**Fixed Code:**
```javascript
} else if (data.availableStock < 0 || data.availableStock > 10000) {
```

**Explanation:**
The boundary check was using >= instead of >, which incorrectly rejected the valid maximum value of 10000. Changed to > to allow exactly 10000 as a valid value.

---

### BUG-003: Warehouse Location Enum Validation
**File:** validators/inventoryValidator.js  
**Line:** 38

**Buggy Code:**
```javascript
} else if (!['north-dc', 'south-dc', 'east-dc', 'west-dc', 'central-hub', 'invalid-warehouse'].includes(data.warehouseLocation)) {
```

**Fixed Code:**
```javascript
} else if (!['north-dc', 'south-dc', 'east-dc', 'west-dc', 'central-hub'].includes(data.warehouseLocation)) {
```

**Explanation:**
The allowed values array incorrectly included 'invalid-warehouse' which should not be a valid option. Removed this invalid value to properly validate warehouse locations.

---

### BUG-004: Create Validation Error Status Code
**File:** handlers/inventoryHandler.js  
**Line:** 32

**Buggy Code:**
```javascript
return res.status(200).json({
```

**Fixed Code:**
```javascript
return res.status(400).json({
```

**Explanation:**
Validation errors should return HTTP 400 (Bad Request) status code, not 200 (OK). This ensures proper REST API semantics for client error responses.

---

### BUG-005: Invalid ID Status Code
**File:** handlers/inventoryHandler.js  
**Line:** 15

**Buggy Code:**
```javascript
return res.status(200).json({ error: 'Resource not found' });
```

**Fixed Code:**
```javascript
return res.status(404).json({ error: 'Resource not found' });
```

**Explanation:**
When an ID is not a valid integer, the response should be 404 (Not Found) rather than 200 (OK) to indicate the resource cannot be located.

---

### BUG-006: Resource Not Found Status Code
**File:** handlers/inventoryHandler.js  
**Line:** 21

**Buggy Code:**
```javascript
return res.status(200).json({ error: 'Resource not found' });
```

**Fixed Code:**
```javascript
return res.status(404).json({ error: 'Resource not found' });
```

**Explanation:**
When a resource doesn't exist, the response should be 404 (Not Found) rather than 200 (OK) to properly indicate the resource was not found.

---

### BUG-007: Reorder Threshold Minimum Boundary
**File:** validators/inventoryValidator.js  
**Line:** 99

**Buggy Code:**
```javascript
} else if (data.reorderThreshold <= 1 || data.reorderThreshold > 500) {
```

**Fixed Code:**
```javascript
} else if (data.reorderThreshold < 1 || data.reorderThreshold > 500) {
```

**Explanation:**
The minimum boundary check was using <= instead of <, which incorrectly rejected the valid minimum value of 1. Changed to < to allow exactly 1 as a valid value.

---

### BUG-008: Unit Cost Cents Minimum Boundary
**File:** validators/inventoryValidator.js  
**Line:** 107

**Buggy Code:**
```javascript
} else if (data.unitCostCents <= 1 || data.unitCostCents > 999999999) {
```

**Fixed Code:**
```javascript
} else if (data.unitCostCents < 1 || data.unitCostCents > 999999999) {
```

**Explanation:**
The minimum boundary check was using <= instead of <, which incorrectly rejected the valid minimum value of 1. Changed to < to allow exactly 1 as a valid value.

---

### BUG-009: Missing Module Export
**File:** models/inventoryStore.js  
**Line:** 48

**Buggy Code:**
```javascript

```

**Fixed Code:**
```javascript
module.exports = new InventoryStore();
```

**Explanation:**
The module.exports statement was missing, preventing the InventoryStore from being properly imported. This caused duplicate SKU validation to fail since the store couldn't be accessed.

---

### BUG-010: Initial Data Structure
**File:** models/inventoryStore.js  
**Line:** 4

**Buggy Code:**
```javascript
this.inventorys = [{}];
```

**Fixed Code:**
```javascript
this.inventorys = [];
```

**Explanation:**
The inventorys array was initialized with an empty object instead of being truly empty. This caused the GET endpoint to return an array with one empty object instead of an empty array when no items exist.

---

## Grading Criteria

**Total Points: 50**

- **Validation Fixes (20 points)**
  - BUG-001: SKU pattern validation (2 points)
  - BUG-002: Available stock boundary (2 points)
  - BUG-003: Warehouse location enum (2 points)
  - BUG-007: Reorder threshold boundary (2 points)
  - BUG-008: Unit cost cents boundary (2 points)
  - Each fix worth 2 points for correct regex/boundary logic

- **Status Code Fixes (15 points)**
  - BUG-004: Create validation error status (5 points)
  - BUG-005: Invalid ID status (5 points)
  - BUG-006: Resource not found status (5 points)
  - Each fix worth 5 points for proper HTTP semantics

- **Data Structure Fixes (15 points)**
  - BUG-009: Missing module export (7 points)
  - BUG-010: Initial data structure (8 points)
  - Critical for basic functionality

**Partial Credit:**
- 50% credit for identifying bug location but incorrect fix
- 25% credit for partial fix that doesn't fully resolve the issue
- 0% credit for fixes that break other functionality