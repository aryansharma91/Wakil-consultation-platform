const Appointment = require("../models/appointment.model");

// 📌 CREATE APPOINTMENT (Client)
exports.createAppointment = async (req, res) => {
  try {
    const { lawyer, date } = req.body;

    const appointment = await Appointment.create({
      client: req.user._id,
      lawyer,
      date,
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 📌 GET ALL APPOINTMENTS (Admin/Lawyer)
exports.getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("client", "name email")
      .populate("lawyer", "name email");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 📌 GET MY APPOINTMENTS (Client)
exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      client: req.user._id,
    }).populate("lawyer", "name email");

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 📌 UPDATE STATUS (Admin/Lawyer)
exports.updateAppointment = async (req, res) => {
  try {
    const { status } = req.body;

    const appointment = await Appointment.findById(req.params.id);

    if (!appointment)
      return res.status(404).json({ msg: "Appointment not found" });

    appointment.status = status || appointment.status;

    await appointment.save();

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};