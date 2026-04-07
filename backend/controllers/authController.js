import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/* ================= REGISTER ================= */
export const registerUser = async (req, res) => {
  console.log("========== REGISTER REQUEST ==========");
  console.log("Request Body:", req.body);
  
  try {
    const { name, email, password } = req.body;
    
    // Validate required fields
    if (!name || !email || !password) {
      console.log("❌ Missing required fields");
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    const cleanEmail = email.trim().toLowerCase();
    console.log("Checking if user exists for:", cleanEmail);

    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      console.log("❌ User already exists!");
      return res.status(400).json({ message: "User already exists" });
    }

    console.log("Hashing password...");
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("Creating user in MongoDB...");
    const user = await User.create({
      name: name.trim(),
      email: cleanEmail,
      password: hashedPassword,
    });
    
    console.log("✅ User created successfully:", user._id);

    // Generate token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    console.log("✅ Token generated, sending response.");
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error("❌ Registration Error:", err);
    res.status(500).json({ message: err.message || "Internal server error during registration" });
  }
};

/* ================= LOGIN ================= */
export const loginUser = async (req, res) => {
  console.log("========== LOGIN REQUEST ==========");
  console.log("Request Body (masked password):", { email: req.body.email, password: req.body.password ? "***" : "missing" });
  
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      console.log("❌ Missing email or password");
      return res.status(400).json({ message: "Please provide email and password" });
    }

    const cleanEmail = email.trim().toLowerCase();
    console.log("Looking up user:", cleanEmail);

    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      console.log("❌ User not found");
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log("User found, comparing passwords...");
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      console.log("❌ Password comparison failed");
      return res.status(401).json({ message: "Invalid credentials" });
    }

    console.log("✅ Password match! Generating token.");
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    console.log("✅ Token generated, sending response.");
    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    console.error("❌ Login Error:", err);
    res.status(500).json({ message: err.message || "Internal server error during login" });
  }
};
