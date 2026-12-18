const Item = require('../models/Item');

// @desc    Get all items (with optional search, status, lowStock filters)
// @route   GET /api/items
exports.getItems = async (req, res, next) => {
  try {
    const { search, status, lowStock } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { sku: { $regex: search, $options: 'i' } },
      ];
    }

    if (status && status !== 'All') {
      query.status = status;
    }

    let items = await Item.find(query).sort({ createdAt: -1 });

    if (lowStock === 'true') {
      items = items.filter((item) => item.quantity <= item.reorderLevel);
    }

    res.status(200).json(items);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new inventory item
// @route   POST /api/items
exports.createItem = async (req, res, next) => {
  try {
    const { sku, name, category, quantity, unit, reorderLevel, status } = req.body;

    if (!sku || !name || quantity === undefined) {
      return res.status(400).json({ message: 'SKU, name, and quantity are required.' });
    }

    const item = await Item.create({
      sku,
      name,
      category,
      quantity,
      unit,
      reorderLevel,
      status,
    });

    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

// @desc    Update an item's details or status
// @route   PUT /api/items/:id
exports.updateItem = async (req, res, next) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!item) {
      return res.status(404).json({ message: 'Item not found.' });
    }

    res.status(200).json(item);
  } catch (error) {
    next(error);
  }
};

// @desc    Adjust stock quantity (IN / OUT)
// @route   PATCH /api/items/:id/adjust
exports.adjustStock = async (req, res, next) => {
  try {
    const { type, amount } = req.body;
    const numericAmount = Number(amount);

    if (!['IN', 'OUT'].includes(type) || isNaN(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        message: 'Provide a valid type ("IN" or "OUT") and a positive amount.',
      });
    }

    const item = await Item.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found.' });
    }

    if (type === 'OUT' && numericAmount > item.quantity) {
      return res.status(400).json({
        message: `Insufficient stock. Current quantity is ${item.quantity} ${item.unit}.`,
      });
    }

    item.quantity = type === 'IN' ? item.quantity + numericAmount : item.quantity - numericAmount;
    await item.save();

    res.status(200).json(item);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an item
// @route   DELETE /api/items/:id
exports.deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found.' });
    }

    res.status(200).json({ message: 'Item deleted successfully.' });
  } catch (error) {
    next(error);
  }
};