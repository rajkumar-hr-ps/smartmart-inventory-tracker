const express = require('express');
const inventoryHandler = require('../handlers/inventoryHandler');

const router = express.Router();

router.get('/inventorys', inventoryHandler.getAllInventorys);
router.get('/inventorys/:id', inventoryHandler.getInventoryById);
router.post('/inventorys', inventoryHandler.createInventory);
router.put('/inventorys/:id', inventoryHandler.updateInventory);
router.delete('/inventorys/:id', inventoryHandler.deleteInventory);

module.exports = router;