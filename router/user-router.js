const express = require('express');
const multer = require('multer');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../db/models/user-schema');
const checkToken = require('../middlewares/check-token');
const nodemailer = require('nodemailer');

const router = express.Router();

router.post('/user/sign-up', async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;
    const user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ message: 'Email already taken..!' });
    }
    if (password != confirmPassword) {
      return res.status(400).json({ message: "Password does't match..!" });
    }
    const hashedPassword = await bcrypt.hash(password, 2);

    await User.create({ ...req.body, password: hashedPassword });
    return res.status(202).json({ message: 'User created successfully' });
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

router.post('/user/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: 'Email incorrect..!' });
    }
    // const isMatching = await bcrypt.compare(password, user.password);
    // if (!isMatching) {
    //   return res
    //     .status(400)
    //     .json({ message: 'Email or Password incorrect..!' });
    // }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.SECRET_KEY,
      {
        expiresIn: '7d',
      }
    );
    return res
      .status(200)
      .json({ message: 'Logged In', token, name: user.name, id: user._id });
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

router.post('/user/forget-password', async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: 'Email incorrect..!' });
    }
    //create token
    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY_RESET, {
      expiresIn: '7d',
    });
    const url = `http://localhost:5173/reset-password/${token}`;

    // Create a transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail', // Use your email provider
      auth: {
        user: process.env.EMAIL_USER, // Your email
        pass: process.env.EMAIL_PASS, // Your email password
      },
      connectionTimeout: 10000,
    });
    // Email options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'RESET PASSWORD MAIL',
      text: `Hi, Please rest your password with this url ${url}`,
    };

    // Send the email
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        throw error;
      } else {
        return res.status(200).json({ message: 'Mail has been sent' });
      }
    });
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});

router.post('/user/reset-password', async (req, res) => {
  try {
    const { password, confirmPassword, token, email } = req.body;
    //check token verify
    console.log(password, confirmPassword, token, email);
    const decoded = jwt.verify(token, process.env.SECRET_KEY_RESET);
    const user = await User.findOne({ email });
    if (decoded.id != user._id) {
      return res.status(202).json({ message: 'invalid token..!' });
    }

    if (password != confirmPassword) {
      return res.status(400).json({ message: "Password does't match..!" });
    }
    const hashedPassword = await bcrypt.hash(password, 2);

    await User.findByIdAndUpdate(user._id, { password: hashedPassword });

    return res.status(202).json({ message: 'Password reset' });
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});
router.get('/user/:id', checkToken(), async (req, res) => {
  try {
    const { id } = req.params;
    const email = 'amal0@gmail.com';
    console.log(id);
    const dbResponse = await User.findById(id);
    return res.status(200).json(dbResponse);
  } catch (e) {
    return res.status(500).json({ message: e.message, error: true });
  }
});
module.exports = router;
