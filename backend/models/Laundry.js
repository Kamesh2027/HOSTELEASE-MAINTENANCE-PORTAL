const mongoose = require("mongoose");

const LaundrySchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: Number,
  status: { type: String, enum: ["pending","completed"], default: "pending" },
}, { timestamps: true });

module.exports = mongoose.model("Laundry", LaundrySchema);
