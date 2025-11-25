const { Schema, model } = require('mongoose');

const addressSchema = Schema({
  houseName: {
    type: String,
  },
  city: {
    type: String,
  },
  pincode: {
    type: String,
  },
});
const userSchema = Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  name: {
    type: String,
    required: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
    lowercase: true,
  },
  role: {
    type: String,
    lowercase: true,
  },
  phone: {
    type: String,
    lowercase: true,
  },
  adrress: [addressSchema],
});

const User = model('users', userSchema);

module.exports = User;
