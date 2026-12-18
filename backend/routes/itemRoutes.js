const express = require('express');
const router = express.Router();
const {
  getItems,
  createItem,
  updateItem,
  adjustStock,
  deleteItem,
} = require('../controllers/itemController');

router.route('/').get(getItems).post(createItem);
router.route('/:id').put(updateItem).delete(deleteItem);
router.patch('/:id/adjust', adjustStock);

module.exports = router;