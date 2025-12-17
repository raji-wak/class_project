const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Suspect = require("../models/Suspect");

// Create a suspect
router.post("/", auth, async (req, res) => {
  try {
    const suspect = new Suspect({
      ...req.body,
      createdBy: req.user.id,
    });
    await suspect.save();
    res.json(suspect);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all suspects
router.get("/", auth, async (req, res) => {
  const suspects = await Suspect.find({ createdBy: req.user.id });
  res.json(suspects);
});

// Get one suspect
router.get("/:id", auth, async (req, res) => {
  const suspect = await Suspect.findById(req.params.id);
  res.json(suspect);
});

// Update suspect
router.put("/:id", auth, async (req, res) => {
  const updated = await Suspect.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

// Delete suspect
router.delete("/:id", auth, async (req, res) => {
  await Suspect.findByIdAndDelete(req.params.id);
  res.json({ message: "Suspect deleted" });
});

module.exports = router;
