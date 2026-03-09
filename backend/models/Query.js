const mongoose = require("mongoose");

const QuerySchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  subject: String,
  description: String,
  category: String,
  status: { type: String, enum: ["open","in-progress","closed"], default: "open" },
  response: { type: String, default: "" },
}, { timestamps: true });

module.exports = mongoose.model("Query", QuerySchema);
