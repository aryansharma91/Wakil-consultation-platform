const express = require("express");
const router = express.Router();

const {
  createAppointment,
  getAppointments,
  getMyAppointments,
  updateAppointment,
} = require("../controllers/appointment.controller");

const protect = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

// Client booking
router.post("/", protect, createAppointment);

// Client view own appointments
router.get("/my", protect, getMyAppointments);

// Admin / Lawyer view all
router.get("/", protect, authorize("admin", "lawyer"), getAppointments);

// Update status
router.put("/:id", protect, authorize("admin", "lawyer"), updateAppointment);

module.exports = router;