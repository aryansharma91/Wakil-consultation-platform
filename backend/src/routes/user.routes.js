const express = require("express");
const router = express.Router();

const { getLawyers, getAllUsers } = require("../controllers/user.controller");
const protect   = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

// Public — used by SelectLawyer page to list bookable lawyers
router.get("/lawyers", getLawyers);

// Admin only — full user list
router.get("/", protect, authorize("admin"), getAllUsers);

module.exports = router;
