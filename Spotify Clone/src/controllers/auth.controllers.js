const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerUser(req, res) {
  const { username, email, pass, role = "user" } = req.body;

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExists) {
    return res.status(409).json({
      message: "User Already Exist !",
    });
  }

  const hash = await bcrypt.hash(pass, 10);

  const user = await userModel.create({
    username,
    email,
    pass: hash,
    role,
  });

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User Created Successfully !",
    user: {
      id: user._id,
      email: user.email,
      pass: user.pass,
      role: user.role,
    },
  });
}


module.exports = {registerUser}