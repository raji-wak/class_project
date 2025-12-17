const mongoose = require("mongoose");

const SuspectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    age: Number,
    description: String,
    lastKnownLocation: String,
    dangerLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Low",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Suspect", SuspectSchema);
