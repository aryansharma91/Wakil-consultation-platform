const Case = require("../models/case.model");

// 📌 CREATE CASE (Admin)
exports.createCase = async (req, res) => {
  try {
    const { title, description, client, lawyer } = req.body;

    const newCase = await Case.create({
      title,
      description,
      client,
      lawyer,
    });

    res.status(201).json(newCase);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 📌 GET ALL CASES (Admin/Lawyer)
exports.getCases = async (req, res) => {
  try {
    const cases = await Case.find()
      .populate("client", "name email")
      .populate("lawyer", "name email");

    res.status(200).json(cases);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 📌 GET MY CASES (Client)
exports.getMyCases = async (req, res) => {
  try {
    const cases = await Case.find({
      client: req.user._id,
    }).populate("lawyer", "name email");

    res.status(200).json(cases);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 📌 UPDATE CASE (Admin/Lawyer)
exports.updateCase = async (req, res) => {
  try {
    const caseData = await Case.findById(req.params.id);

    if (!caseData) {
      return res.status(404).json({ msg: "Case not found" });
    }

    caseData.title = req.body.title || caseData.title;
    caseData.description = req.body.description || caseData.description;
    caseData.status = req.body.status || caseData.status;
    caseData.lawyer = req.body.lawyer || caseData.lawyer;

    await caseData.save();

    res.status(200).json(caseData);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 📌 DELETE CASE (Admin)
exports.deleteCase = async (req, res) => {
  try {
    const caseData = await Case.findById(req.params.id);

    if (!caseData) {
      return res.status(404).json({ msg: "Case not found" });
    }

    await caseData.deleteOne();

    res.status(200).json({ msg: "Case deleted" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// 📌 ADD NOTE
exports.addNote = async (req, res) => {
  try {
    const caseData = await Case.findById(req.params.id);

    if (!caseData) {
      return res.status(404).json({ msg: "Case not found" });
    }

    caseData.notes.push({
      text: req.body.text,
    });

    await caseData.save();

    res.status(200).json(caseData);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};