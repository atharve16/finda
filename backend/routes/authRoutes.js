const express = require("express");
const router = express.Router();

const { registerUser, loginUser } = require("../controllers/authController");

// Register
router.post("/register", registerUser);

// Login (we'll build next)
router.post("/login", loginUser);

module.exports = router;