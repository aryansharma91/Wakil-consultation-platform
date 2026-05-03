const express = require("express");
const router = express.Router();

const {
  createCase,
  getCases,
  getMyCases,
  updateCase,
  deleteCase,
  addNote,
} = require("../controllers/case.controller");

const protect = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

// Admin creates case
router.post("/", protect, authorize("admin"), createCase);

// Admin/Lawyer view all
router.get("/", protect, authorize("admin", "lawyer"), getCases);

// Client view own cases
router.get("/my", protect, getMyCases);

// Update case
router.put("/:id", protect, authorize("admin", "lawyer"), updateCase);

// Delete case
router.delete("/:id", protect, authorize("admin"), deleteCase);

// Add note
router.post("/:id/notes", protect, addNote);

module.exports = router;