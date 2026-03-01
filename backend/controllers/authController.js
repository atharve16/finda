const jwt = require("jsonwebtoken");
const jwtConfig = require("../config/jwt");
const { hashPassword, comparePassword } = require("../utils/hash");
const {
  findUserByEmail,
  createUser
} = require("../models/userModel");

// ================= REGISTER =================
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // ---------- Validation ----------
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters"
      });
    }

    // ---------- Check existing user ----------
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    // ---------- Hash Password ----------
    const hashedPassword = await hashPassword(password);

    // ---------- Save User ----------
    const userId = await createUser(
      name,
      email,
      hashedPassword
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      userId
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server error"
    });
  }
};

// ================= LOGIN =================
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ---------- Validation ----------
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    // ---------- Check User ----------
    const user = await findUserByEmail(email);

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // ---------- Compare Password ----------
    const isMatch = await comparePassword(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // ---------- Generate JWT ----------
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email
      },
      jwtConfig.secret,
      { expiresIn: jwtConfig.expiresIn }
    );

    // ---------- Response ----------
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server error"
    });
  }
};

module.exports = {
  registerUser,
  loginUser
};