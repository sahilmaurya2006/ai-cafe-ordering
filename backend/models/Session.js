const mongoose = require('mongoose');

const CartItemSchema = new mongoose.Schema(
  {
    item: {
      type: String,
      required: true,
    },
    qty: {
      type: Number,
      required: true,
      default: 1,
      min: 1,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false }
);

const SessionSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: true,
      index: true,
      unique: true,
    },
    table: {
      type: Number,
      required: true,
    },
    cart: {
      type: [CartItemSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Session', SessionSchema);

