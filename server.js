const express = require('express');
const cors = require('cors');
const multer = require('multer');
require('dotenv').config('./.env');
require('./db');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

//routes
const userRoutes = require('./router/user-router');
app.use(userRoutes);
const categoryRoutes = require('./router/category-router');
app.use(categoryRoutes);
const productRoutes = require('./router/product-router');
app.use(productRoutes);
const cartRoutes = require('./router/cart-router');
app.use(cartRoutes);
const orderRoutes = require('./router/order-router');
app.use(orderRoutes);

app.listen(3000, () => {
  console.log('app is running @ http://loclahost:3000');
});
