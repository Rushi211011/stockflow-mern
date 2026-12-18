const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Invalid MongoDB ObjectId (e.g., /api/items/123)
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid item ID format.' });
  }

  // Mongoose duplicate key error (duplicate SKU)
  if (err.code === 11000) {
    return res.status(409).json({
      message: `An item with SKU "${err.keyValue.sku}" already exists.`,
    });
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({ message: messages.join(', ') });
  }

  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;