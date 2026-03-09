const mongoose = require("mongoose");

const MenuSchema = new mongoose.Schema({
  day: { type: String, required: true },
  breakfast: { type: [String], default: [] },
  lunch: { type: [String], default: [] },
  dinner: { type: [String], default: [] },
}, { timestamps: true });

module.exports = mongoose.model("Menu", MenuSchema);
