const { Schema, model } = require('mongoose');
const productSchema = Schema({
  productId: {
    type: Schema.Types.ObjectId,
    ref: 'products',
  },
  quantity: {
    type: Number,
  },
});
const OrderSchema = Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'users',
  },
  product: {
    productSchema,
  },
  total: {
    type: Number,
  },
});

const Order = model('orders', OrderSchema);

module.exports = Order;
