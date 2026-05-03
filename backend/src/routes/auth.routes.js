const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getProfile,
} = require("../controllers/auth.controller");

const protect = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

router.post("/register", register);
router.post("/login", login);

// protected route
router.get("/me", protect, getProfile);

// role based protected route for admin only
router.get("/admin", protect, authorize("admin"), (req, res) => {
    res.send("Admin access granted");
});

module.exports = router;