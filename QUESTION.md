# SmartMart Inventory Tracker - REST API Debugging

SmartMart's AI-powered local marketplace has a critical bug where inventory quantities become negative when multiple customers simultaneously purchase the last few items of trending products. The inventory service fails to properly handle concurrent stock reservations during flash sales, causing overselling and angry customers receiving cancellation emails after successful payments.

| Difficulty | Role |
|---|---|
| Medium | Backend Developer |
| **Score** | **Time Limit** |
| 50 points | 45 minutes |
| **Focus Areas** | |
| concurrency control, data integrity, error handling, business rules, validation | |

---

# Problem Description

You've been assigned to debug SmartMart's inventory management REST API. The system is experiencing multiple failures during testing, with various endpoints returning incorrect status codes, validation errors not being properly handled, and data integrity issues.

The test suite is currently failing across multiple scenarios including validation, error handling, and basic CRUD operations. Your task is to identify and fix all the bugs to make the tests pass.

## Data Model

The inventory system manages the following data structure:

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| productSku | string | Yes | 6-20 chars, pattern: ^SM-[A-Z0-9]{3,17}$ | SmartMart product SKU identifier with SM- prefix |
| availableStock | integer | Yes | 0-10000 | Current available quantity for purchase |
| reservedStock | integer | Yes | 0-5000 | Quantity temporarily reserved during checkout process |
| warehouseLocation | string | Yes | enum: north-dc, south-dc, east-dc, west-dc, central-hub | Physical warehouse location code |
| reorderThreshold | integer | Yes | 1-500 | Minimum stock level before automatic reorder triggers |
| unitCostCents | integer | No | 1-999999999 | Product cost in cents for multi-currency support |
| isFlashSaleEligible | boolean | No | - | Whether this item can participate in flash sales events |

---

# Requirements

## API Endpoints
The system must support the following REST endpoints:
- `GET /inventorys` - List all inventory items
- `GET /inventorys/:id` - Get inventory item by ID
- `POST /inventorys` - Create new inventory item
- `PUT /inventorys/:id` - Update existing inventory item
- `DELETE /inventorys/:id` - Delete inventory item

## Validation Requirements
- All required fields must be validated
- Field constraints must be properly enforced
- Invalid data should return appropriate error responses
- Duplicate product SKUs should be prevented

## Error Handling Requirements
- Validation errors should return 400 status code
- Resource not found should return 404 status code
- Invalid IDs should return 404 status code
- Error responses should follow consistent format

## Data Integrity Requirements
- System should handle boundary values correctly
- Enum values must be strictly validated
- Numeric ranges must be properly enforced
- Initial system state should be clean

---

# API Examples

## Create Inventory Item
```http
POST /inventorys
Content-Type: application/json

{
  "productSku": "SM-ABC123",
  "availableStock": 100,
  "reservedStock": 5,
  "warehouseLocation": "north-dc",
  "reorderThreshold": 10,
  "unitCostCents": 2500,
  "isFlashSaleEligible": true
}
```

**Success Response (201):**
```json
{
  "data": {
    "id": 1,
    "productSku": "SM-ABC123",
    "availableStock": 100,
    "reservedStock": 5,
    "warehouseLocation": "north-dc",
    "reorderThreshold": 10,
    "unitCostCents": 2500,
    "isFlashSaleEligible": true
  }
}
```

**Validation Error Response (400):**
```json
{
  "error": "Validation failed",
  "errors": ["productSku is required"]
}
```

## Get Inventory Item
```http
GET /inventorys/1
```

**Success Response (200):**
```json
{
  "data": {
    "id": 1,
    "productSku": "SM-ABC123",
    "availableStock": 100,
    "reservedStock": 5,
    "warehouseLocation": "north-dc",
    "reorderThreshold": 10,
    "unitCostCents": 2500,
    "isFlashSaleEligible": true
  }
}
```

**Not Found Response (404):**
```json
{
  "error": "Resource not found"
}
```

---

# Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the test suite to see failing tests:
```bash
npm test
```

3. Start the development server:
```bash
npm start
```

4. Debug and fix the issues to make all tests pass

The API will be available at `http://localhost:3000` when running.