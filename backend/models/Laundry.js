const mongoose = require("mongoose");

const LaundrySchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: Number,
  date: { type: String }, // e.g. '2026-03-09'
  time: { type: String }, // e.g. '14:30'
  status: { type: String, enum: ["pending","completed"], default: "pending" },
}, { timestamps: true });

module.exports = mongoose.model("Laundry", LaundrySchema);
