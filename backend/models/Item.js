const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    sku: {
      type: String,
      required: [true, 'SKU is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: ['Raw Material', 'Packaging', 'Finished Goods'],
      default: 'Raw Material',
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [0, 'Quantity cannot be negative'],
    },
    unit: {
      type: String,
      enum: ['pcs', 'kg', 'boxes', 'rolls'],
      default: 'pcs',
    },
    reorderLevel: {
      type: Number,
      default: 10,
      min: [0, 'Reorder level cannot be negative'],
    },
    status: {
      type: String,
      enum: ['Pending Approval', 'Approved', 'Dispatched'],
      default: 'Pending Approval',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema);