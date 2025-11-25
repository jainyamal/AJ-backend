const { Schema, model } = require('mongoose');

const CartSchema = Schema({
  productId: {
    type: Schema.Types.ObjectId,
    ref: 'products',
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'users',
  },
  quantity: {
    type: Number,
  },
});

const Cart = model('carts', CartSchema);

module.exports = Cart;
