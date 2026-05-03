const User = require("../models/user.model");

// GET /api/users/lawyers  — public, returns all users with role=lawyer
exports.getLawyers = async (req, res) => {
  try {
    const lawyers = await User.find({ role: "lawyer" }).select("-password");
    res.status(200).json(lawyers);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// GET /api/users  — Admin only, returns all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
