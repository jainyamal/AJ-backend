const { Schema, model } = require('mongoose');

const CategorySchema = Schema({
  name: {
    type: String,
  },
});

const Category = model('categories', CategorySchema);

module.exports = Category;
