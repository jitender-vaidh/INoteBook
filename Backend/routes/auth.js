const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const User = require('../Models/User');
const bcrypt = require("bcryptjs");
const jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchUser')


// Secret token for user.
const JWT_SECRET = "Jassuisagoodb$oy"; // Replace with process.env.JWT_SECRET in production

// 📌ROUTE 1: Create a user using: POST "/api/auth/createuser". No login required.
router.post('/createuser', [
  body('name', 'Name must be at least 3 characters.').isLength({ min: 3 }),
  body('email', 'Invalid email.').isEmail(),
  body('password', 'Password must be at least 5 characters.').isLength({ min: 5 })
], async (req, res) => {
  let success = false;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success, errors: errors.array() });
  }

  const { name, email, password } = req.body;

  try {
    let existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success, error: "A user with this email already exists." });
    }
    const salt = await bcrypt.genSalt(10);
    const secPass = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      name,
      email,
      password: secPass
    });

    const data = {
      user: {
        id: newUser.id
      }
    };

    const authToken = jwt.sign(data, JWT_SECRET);
    success = true;
    res.status(200).json({ message: 'User created successfully', success, authToken });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).send("Internal Server Error");
  }
});


// 📌 Route 2: Authentication a user using: POST "/api/auth/login". No login required.
router.post('/login', [
  body('email', 'Invalid email.').isEmail(),
  body('password', 'Password cannot be blank.').exists(),
], async (req, res) => {
  let success = false;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success, errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success, error: "Invalid credentials" });
    }

    const passwordCompare = await bcrypt.compare(password, user.password);
    if (!passwordCompare) {
      return res.status(400).json({ success, error: "Invalid credentials" });
    }

    const data = {
      user: {
        id: user.id
      }
    };

    const authToken = jwt.sign(data, JWT_SECRET);
    success = true;
    res.status(200).json({ message: 'Login successful', success, authToken });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).send("Internal server error");
  }
});

// 📌 Route 3: Get logged in user details using: POST "/api/auth/getuser". Login required.
router.post('/getuser', fetchuser, async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    res.send(user);
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).send("Internal server error");
  }
})
module.exports = router