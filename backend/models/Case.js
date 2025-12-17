const mongoose = require("mongoose");

const CaseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    status: {
      type: String,
      enum: ["Open", "Under Investigation", "Closed"],
      default: "Open",
    },
    suspects: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Suspect",
      },
    ],
    evidence: [
      {
        description: String,
        date: { type: Date, default: Date.now },
      },
    ],
    witnessStatements: [
      {
        name: String,
        statement: String,
        date: { type: Date, default: Date.now },
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Case", CaseSchema);
