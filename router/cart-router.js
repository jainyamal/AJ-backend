const express = require('express');
const Cart = require('../db/models/cart-schema');
const checkToken = require('../middlewares/check-token');

const router = express.Router();
//Add new category
router.post('/cart', checkToken(), async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;
    const { body } = req;
    const cart = await Cart.findOne({ userId, productId });
    //exist cart update by qantity
    if (cart) {
      body.quantity = cart.quantity + 1;
      await Cart.findByIdAndUpdate(cart._id, body);
      return res.status(200).json({ message: 'Cart updated successfully' });
    } else {
      Cart.create(body);
      return res.status(200).json({ message: 'Cart created successfully' });
    }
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

//cart list
router.get('/categoryByLimit', checkToken(), async (req, res) => {
  try {
    const dbResponse = await Category.find().limit(10);

    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

router.get('/cart-count/:userid', checkToken(), async (req, res) => {
  try {
    const { userid } = req.params;
    let count = 0;
    //const count = await Cart.countDocuments({ userId: userid });
    const result = await Cart.aggregate([
      {
        $unwind: '$items', // Deconstructs the `items` array into individual documents
      },
      {
        $group: {
          _id: '$userId', // Group all documents together
          totalQuantity: { $sum: '$items.quantity' }, // Sum up the `quantity` field
        },
      },
    ]);
    //console.log(result);
    result.forEach(element => {
      count += element.quantity;
    });
    console.log(count);
    return res.status(200).json(count);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

router.delete('/cart/:userId', checkToken(), async (req, res) => {
  try {
    const { userId } = req.params;
    await Cart.deleteMany({ userId: userId });
    return res.status(201).json({ message: 'Order deleted succesfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});
module.exports = router;
