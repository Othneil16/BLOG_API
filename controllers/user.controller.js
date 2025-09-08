const userModel = require("../models/user.model");

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

//  create user handler
exports.createUser = async (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ message: `Missing fields required` });
  }

  const salt = bcrypt.genSaltSync(Number(process.env.genSaltSync));
  const hashPassword = bcrypt.hashSync(password, salt);

  try {
    const user = new userModel({
      username,
      email,
      password: hashPassword,
    });

    await user.save();

    return res.status(201).json({
      message: `User with username: ${username} is created successfully`,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      message: `Internal server error`,
    });
  }
};

// Login user Handler
exports.loginUser = async(req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: `Missing fields required` });
    }

    const checkUser = await userModel.findOne({ email });
    if (!checkUser) {
      return res.status(404).json({
        message: `User does not exist`,
      });
    }

    const isMatch =   bcrypt.compareSync(password, checkUser.password);
    if (!isMatch) {
      return res.status(400).json({
        message: `Invalid password`,
      });
    }

    const token = jwt.sign(
      { userId: checkUser._id, username: checkUser.username },
      process.env.JWT_SECRET,
      { expiresIn: "30mins" }
    );
    if (!token) {
      return res.status(404).json({
        message: `Token not found`,
      });
    }

    res.status(200).json({
      message: `User logged in successfully`,
      token,
    });
  } catch (error) {
    console.log(error.stack);
    return res.status(500).json({
      message: `Internal server error`,
    });
  }
};

// GET user Handler
exports.getAUser = async (req, res) => {
  // Get the id
  const { userid } = req.params;
  if (!userid) {
    return res.status(404).json({
      message: `Id not found`,
    });
  }
  try {
    const user = await userModel.findById(userid);
    if (!user) {
      return res.status(404).json({
        message: `User does not exist`,
      });
    }

    return res.status(200).json({
      message: `User with username ${user.username} is found successfully`,
      user,
    });
  } catch (error) {
    console.log(error.stack)
    return res.status(500).json({
      error: error.message,
    });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await userModel.find();
    if (!users || users.length < 1) {
      return res.status(404).json({
        message: ` User not found`,
      });
    }

    res.status(200).json({
      message: `There are ${users.length} users found successfully in our database`,
      users,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

//update a user detail {username} (should only be the user)
// log out function
