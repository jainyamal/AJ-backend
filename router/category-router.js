const express = require('express');
const Category = require('../db/models/category-schema');
const checkToken = require('../middlewares/check-token');

const router = express.Router();
//Add new category
router.post('/category', checkToken(), async (req, res) => {
  try {
    const { body } = req;
    const { name } = req.body;

    //check email exist
    const category = await Category.findOne({ name });
    if (category) {
      return res.status(201).json({ message: 'Category already exist..!' });
    }

    Category.create(body);
    return res.status(200).json({ message: 'Category created successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

//category list
router.get('/category', checkToken(), async (req, res) => {
  try {
    const dbResponse = await Category.find();

    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

//category list
router.get('/categoryByLimit', checkToken(), async (req, res) => {
  try {
    const dbResponse = await Category.find().limit(10);

    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

module.exports = router;
