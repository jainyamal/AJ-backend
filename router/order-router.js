const express = require('express');
const Order = require('../db/models/order-schema');
const Cart = require('../db/models/order-schema');
const checkToken = require('../middlewares/check-token');

const router = express.Router();
//Add new category
router.post('/order', checkToken(), async (req, res) => {
  try {
    const { userId } = req.body;
    const { body } = req;

    Order.create(body);
    return res.status(200).json({ message: 'Order placed  successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

//cart list by user wise
router.get('/cart/:userid', checkToken(), async (req, res) => {
  try {
    const { userid } = req.params;

    const dbResponse = await Cart.find({ userId: userid }).populate([
      'productId',
      'userId',
    ]);
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

module.exports = router;
