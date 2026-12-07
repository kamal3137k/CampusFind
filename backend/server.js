const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const User = require("./models/UsersModel");

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
const PORT = process.env.PORT || 5000;

mongoose
  .connect("mongodb+srv://kamal3137k_db_user:QmXiqRUQcAh0Vsur@campusfind.vv2748p.mongodb.net")
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log("App is listening successfully");
    });
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err.message);
  });

app.get("/", (req, res) => {
  res.send("Lost and Find portal Backend is running!");
});

app.post("/register", async (req, res) => {
  try {
    const user = req.body;

    const newUser = await User.create({
      name: user.fullName,
      phoneNo: user.phoneNo,
      email: user.email,
      password: user.password,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Registration failed",
      error: err.message,
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const isRegistered = await User.findOne({
      email,
      password,
    });

    if (isRegistered) {
      return res.status(200).json({
        success: true,
        message: "Login successful",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Internal server error",
    });
  }
});
