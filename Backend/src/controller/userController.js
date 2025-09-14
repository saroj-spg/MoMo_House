const User = require("../model/userModel");
const bcrypt = require("bcryptjs");


const jwt = require("jsonwebtoken");
const signUp = async (req, res) => {
  try {
    const { email, password,confirmPassword, name, phone } = req.body;
    if (!email || !password ||!confirmPassword || !name || !phone) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }
    const hashPassword = await bcrypt.hash(password, 10);
    let response = await new User({
      name,
      email,
      phone,
      password: hashPassword,
      confirmPassword:hashPassword,
    
    });
    response = await response.save();
    res.status(201).json({ msg: " user created successfully  ", response });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide email and password  fields" });
    }
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(400).json({ msg: "User does not exist" });
    }
    const isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }
    const token = jwt.sign(
      { id: existingUser._id, role: existingUser.role },
      "iukgaefbjabhfuqhbefouqbyefoubyqefoiubyqefoyqbofcy"
    );
    res.status(200).json({
      msg: " User Login successful",
      user: existingUser,
      token: token,
    });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
};

const getUser = (req, res) => {
  res.status(200).json({ msg: " User Login successful", user: req.userInfo });
  // console.log("getUser")
  // res.send("getUser")
};
const getAllUser = async (req, res) => {
  try {
    // Fetch all users from the database
    const users = await User.find({});
    
    // Check if users exist
    if (!users || users.length === 0) {
      return res.status(404).json({ msg: "No users found" });
    }

    res.status(200).json({ msg: "Users fetched successfully", users });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ msg: "Server Error", error: error.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const token = req.headers.authorization?.split(" ")[1]; // Get token from headers

    if (!token) return res.status(401).json({ message: "No token provided" });

    // Verify the JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) return res.status(403).json({ message: "Invalid token" });

    // Check if the user exists
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Delete the user
    await User.findByIdAndDelete(userId);

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { signUp, login, getUser,getAllUser,deleteUser };