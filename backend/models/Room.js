// models/Room.js
const mongoose = require("mongoose");


const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  regNo: { type: String, required: true },
  email: { type: String, required: true },
  mobile: { type: String, required: true },
});

const RoomSchema = new mongoose.Schema({
  hostel: { type: String, default: "" },
  floor: { type: String, default: "" },
  number: { type: String, required: true },
  available: { type: Boolean, default: true },
  // Use `members` consistently across app
  members: { type: [StudentSchema], default: [] },
  requests: {
    type: [
      {
        name: { type: String, required: true },
        regNo: { type: String, required: true },
        mobile: { type: String, required: true },
        requestedAt: { type: Date, default: Date.now }
      }
    ],
    default: []
  },
});

module.exports = mongoose.model("Room", RoomSchema);
