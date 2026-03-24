const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const dayToMs = 24 * 60 * 60 * 1000;

// Register a new user
exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (await User.findOne({ email })) {
      res.status(400).json({ message: "User already exists" });
      return;
    }
    const newUser = await User.create({ name, email, password });
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res
      .status(201)
      .cookie("token", token, {
        httpOnly: true,
        secure: true,
        maxAge: dayToMs,
      })
      .json({ message: "Signup Successful" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Login an existing user
exports.signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      res.status(400).json({ message: "User not found" });
      return;
    }
    if (await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });
      res
        .status(200)
        .cookie("token", token, {
          httpOnly: true,
          secure: true,
          maxAge: dayToMs,
        })
        .json({ message: "Signin Successful" });
      return;
    } else {
      res.status(400).json({ message: "Invalid credentials" });
      return;
    }
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

exports.signout = async (req, res) => {
  try {
    res.clearCookie("token").json({ message: "Signout successful" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};
