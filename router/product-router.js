const express = require('express');
const multer = require('multer');
const uniqid = require('uniqid');
const Product = require('../db/models/product-schema');
const checkToken = require('../middlewares/check-token');

const router = express.Router();

//Add new Product
router.post('/product', checkToken(), async (req, res) => {
  try {
    const { body } = req;
    const { title } = req.body;

    //check email exist
    const product = await Product.findOne({ title });
    if (product) {
      return res.status(201).json({ message: 'Product already exist..!' });
    }

    Product.create(body);
    return res.status(200).json({ message: 'Product created successfully' });
    console.log(user);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

//Product list
router.get('/products', checkToken(), async (req, res) => {
  try {
    //Search options
    const {
      sortBy = 'title',
      sortOrder = 'asc',
      page = 1,
      limit = 10,
    } = req.query;

    const dbResponse = await Product.find().sort({ [sortBy]: sortOrder });
    // .skip((page - 1) * limit)
    // .limit(limit);

    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

//upload product image
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/images/');
  },
  filename: (req, file, cb) => {
    cb(null, `${uniqid()}-${file.originalname}`);
  },
});
const upload = multer({ storage: storage });

router.post(
  '/product/upload-image',
  checkToken(),
  upload.single('img'),
  (req, res) => {
    try {
      //console.log(req.file);
      res.status(201).json({
        message: 'image uploaded',
        url: `http://localhost:3000/images/${req.file.filename}`,
      });
    } catch (e) {
      return res.status(403).json({ message: e.message });
    }
  }
);

//product edit
router.get('/product/:id', checkToken(), async (req, res) => {
  try {
    const { id } = req.params;
    const dbResponse = await Product.findById(id).populate([
      'category',
      'userId',
    ]);
    return res.status(201).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});
//product delete
router.delete('/product/:id', checkToken(), async (req, res) => {
  try {
    const { id } = req.params;
    await Product.findByIdAndDelete(id);
    return res.status(201).json({ message: 'Product deleted succesfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

//product update

router.patch('/product/:id', checkToken(), async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req;
    await Product.findByIdAndUpdate(id, body);
    return res.status(201).json({ message: 'Product updated succesfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

//category agisnt products list
router.get('/product-category/:id', checkToken(), async (req, res) => {
  try {
    const { id } = req.params;

    const dbResponse = await Product.find({ category: id }).populate([
      'category',
      'userId',
    ]);

    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

router.get('/product-filter', checkToken(), async (req, res) => {
  try {
    //Search options
    const {
      title,
      price,
      minprice,
      maxprice,
      sortBy = 'title',
      sortOrder = 'asc',
      page = 1,
      limit = 1,
    } = req.query;
    const query = {};
    if (title) query.title = { $regex: title, $options: 'i' };
    if (price) query.price = price;
    else if (minprice && maxprice)
      query.price = { $lte: maxprice, $gte: minprice };
    else if (minprice) query.price = { $gte: minprice };
    else if (maxprice) query.price = { $lte: maxprice };
    console.log(query);
    const dbResponse = await Product.find(query)
      .populate(['category', 'userId'])
      .sort({ [sortBy]: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit);
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

router.get('/my-products/:userId', checkToken(), async (req, res) => {
  try {
    //Search options
    const { userId } = req.params;
    const dbResponse = await Product.find({ userId: userId }).populate([
      'category',
      'userId',
    ]);

    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});
module.exports = router;
