console.log("✅ server.js loaded");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/suspects", require("./routes/suspects"));
app.use("/api/cases", require("./routes/cases"));

app.get("/", (req, res) => {
  res.send("Detective API is running");
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

app.listen(5000, () => {
  console.log("✅ Server running on port 5000");
});
