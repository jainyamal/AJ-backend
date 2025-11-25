const { Schema, model } = require('mongoose');

const productSchema = Schema({
  title: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  description: {
    type: String,
    required: true,
    lowercase: true,
  },
  price: {
    type: Number,
    required: true,
    lowercase: true,
  },
  image: {
    type: String,
    lowercase: true,
  },
  category: {
    type: Schema.Types.ObjectId,
    ref: 'categories',
  },
  stock: {
    type: String,
    lowercase: true,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'users',
  },
});

const Product = model('products', productSchema);

module.exports = Product;
