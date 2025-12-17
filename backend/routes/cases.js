const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const Case = require("../models/Case");

// Create a case
router.post("/", auth, async (req, res) => {
  try {
    const newCase = new Case({
      ...req.body,
      createdBy: req.user.id,
    });

    await newCase.save();
    res.json(newCase);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all cases for the logged-in detective
router.get("/", auth, async (req, res) => {
  const cases = await Case.find({ createdBy: req.user.id }).populate(
    "suspects"
  );
  res.json(cases);
});

// Get a single case
router.get("/:id", auth, async (req, res) => {
  const foundCase = await Case.findById(req.params.id).populate("suspects");
  res.json(foundCase);
});

// Update a case
router.put("/:id", auth, async (req, res) => {
  const updatedCase = await Case.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  }).populate("suspects");

  res.json(updatedCase);
});

// Delete a case
router.delete("/:id", auth, async (req, res) => {
  await Case.findByIdAndDelete(req.params.id);
  res.json({ message: "Case deleted" });
});

module.exports = router;

// Add evidence to a case
router.post("/:id/evidence", auth, async (req, res) => {
  try {
    const foundCase = await Case.findById(req.params.id);

    foundCase.evidence.push({
      description: req.body.description,
      date: new Date(),
    });

    await foundCase.save();
    res.json(foundCase);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add witness statement
router.post("/:id/witness", auth, async (req, res) => {
  try {
    const foundCase = await Case.findById(req.params.id);

    foundCase.witnessStatements.push({
      name: req.body.name,
      statement: req.body.statement,
      date: new Date(),
    });

    await foundCase.save();
    res.json(foundCase);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete evidence
router.delete("/:caseId/evidence/:evidenceId", auth, async (req, res) => {
  try {
    const foundCase = await Case.findById(req.params.caseId);

    foundCase.evidence = foundCase.evidence.filter(
      (e) => e._id.toString() !== req.params.evidenceId
    );

    await foundCase.save();
    res.json(foundCase);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete witness statement
router.delete("/:caseId/witness/:witnessId", auth, async (req, res) => {
  try {
    const foundCase = await Case.findById(req.params.caseId);

    foundCase.witnessStatements = foundCase.witnessStatements.filter(
      (w) => w._id.toString() !== req.params.witnessId
    );

    await foundCase.save();
    res.json(foundCase);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
