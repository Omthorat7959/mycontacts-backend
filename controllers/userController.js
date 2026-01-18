const asyncHandler = require("express-async-handler");
const User = require("../model/userModel");
const bcrypt = require("bcryptjs");

// @desc    regisster a user
// @route   POST /api/users/register
// @access  Public
const registerUsers = asyncHandler( async(req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please add all fields");
  }
  // tocheck if there is an existing user 
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }
  
  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log(hashedPassword);
  
 const createdUser = await User.create({
    name,
    email,
    password: hashedPassword,
 });
  
 console.log(`createdUser ${createdUser}`);

 if (createdUser) {
    res.status(201).json({
      _id: createdUser.id,  email: createdUser.email, name: createdUser.name,
    });
 } else {
    res.status(400);
    throw new Error("Invalid user data");
 }

  res.json({ message: "register the user" });
});


// @desc    login a user
// @route   POST /api/users/login
// @access  Public
const loginUsers = asyncHandler( async(req, res) => {
  res.json({ message: "login the user" });
});

// @desc    get the current user
// @route   GET /api/users/current
// @access  Public
const getCurrentUser = asyncHandler( async(req, res) => {
  res.json({ message: "get the current user" });
});




module.exports = {
  registerUsers,
    loginUsers,
    getCurrentUser,
};