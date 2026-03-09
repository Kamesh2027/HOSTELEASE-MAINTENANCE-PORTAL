// controllers/roomController.js
const Room = require("../models/Room");

// Get all rooms (student + admin)
exports.getRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    // Ensure requests array is included in response
    res.json(rooms.map(room => ({
      ...room.toObject(),
      requests: room.requests || []
    })));
  } catch (err) {
    console.error("Get Rooms Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Add new room (admin only)
exports.addRoom = async (req, res) => {
  try {
    const { hostel, floor, number } = req.body;
    if (!hostel || !floor || !number) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const exists = await Room.findOne({ hostel, floor, number });
    if (exists) return res.status(400).json({ msg: "Room already exists in this hostel and floor" });

    const room = await Room.create({ hostel, floor, number });
    res.status(201).json(room);
  } catch (err) {
    console.error("Add Room Error:", err);
    // handle unique index errors more clearly
    if (err.code === 11000) {
      return res.status(400).json({ msg: "Room number must be unique" });
    }
    res.status(500).json({ msg: "Server error" });
  }
};

// Add student to room (max 4)
// Handle student room join request
// Admin: reject room join request
exports.rejectRoomRequest = async (req, res) => {
  try {
    const roomId = req.params.id;
    const { regNo } = req.body;
    if (!regNo) return res.status(400).json({ msg: "regNo required" });
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ msg: "Room not found" });
    room.requests = (room.requests || []).filter(r => r.regNo !== regNo);
    await room.save();
    res.json({ msg: "Request rejected" });
  } catch (err) {
    console.error("Reject room request error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
// Admin: view room join requests
exports.getRoomRequests = async (req, res) => {
  try {
    const roomId = req.params.id;
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ msg: "Room not found" });
    res.json(room.requests || []);
  } catch (err) {
    console.error("Get room requests error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
exports.requestRoomJoin = async (req, res) => {
  try {
    const { name, regNo, mobile } = req.body;
    const roomId = req.params.id;
    if (!name || !regNo || !mobile) {
      return res.status(400).json({ msg: "name, regNo and mobile are required" });
    }
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ msg: "Room not found" });
    // Store request in room.requests array (create if not exists)
    if (!room.requests) room.requests = [];
    room.requests.push({ name, regNo, mobile, requestedAt: new Date() });
    await room.save();
    res.json({ msg: "Request submitted successfully" });
  } catch (err) {
    console.error("Room join request error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
exports.addStudentToRoom = async (req, res) => {
  try {
    console.log("🟩 Add student route hit");
    console.log("🟨 Room ID received:", req.params.id);
    console.log("🟨 Request body:", req.body);

    const { name, regNo, mobile, email } = req.body;
    // Validate incoming student data
    if (!name || !regNo || !mobile || !email) {
      return res.status(400).json({ msg: "Student name, regNo, email and mobile are required" });
    }

    const room = await Room.findById(req.params.id);
    if (!room) {
      console.log("❌ Room not found in DB for ID:", req.params.id);
      return res.status(404).json({ msg: "Room not found" });
    }

    if (room.members.length >= 4) {
      return res.status(400).json({ msg: "Room is full (max 4 students)" });
    }

    // Prevent duplicate student addition (regNo or email in this room)
    if (room.members.some(m => m.regNo === regNo)) {
      return res.status(400).json({ msg: "Student with this regNo already in this room" });
    }
    if (room.members.some(m => m.email === email)) {
      return res.status(400).json({ msg: "Student with this email already in this room" });
    }

    // Prevent assigning a student to multiple rooms
    const otherRoom = await Room.findOne({
      _id: { $ne: room._id },
      $or: [
        { "members.regNo": regNo },
        { "members.email": email }
      ]
    });
    if (otherRoom) {
      return res.status(400).json({ msg: `Student is already assigned to another room (${otherRoom.hostel} - ${otherRoom.number})` });
    }

    room.members.push({ name, regNo, mobile, email });
    room.available = room.members.length < 4;

    // Remove request for this student if exists
    room.requests = (room.requests || []).filter(r => r.regNo !== regNo);

    await room.save();
    res.json(room);
  } catch (err) {
    console.error("🔥 Add Student Error:", err);
    // If invalid ObjectId sent, Mongoose throws CastError
    if (err.name === "CastError") {
      return res.status(400).json({ msg: "Invalid room id" });
    }
    res.status(500).json({ msg: "Server error" });
  }
};

// Remove a student from a room
exports.removeStudent = async (req, res) => {
  try {
    const { roomId, studentId } = req.params;
    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ msg: "Room not found" });

    room.members = room.members.filter((s) => s._id.toString() !== studentId && s.regNo !== studentId);
    // Remove any members missing required email field (data cleanup)
    room.members = room.members.filter((s) => s.email);
    room.available = room.members.length < 4;
    await room.save();

    res.json(room);
  } catch (err) {
    console.error("Remove Student Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// Delete a room
exports.deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) return res.status(404).json({ msg: "Room not found" });

    // Unassign students from this room (if you track room assignment in User model)
    const User = require("../models/User");
    if (room.members && room.members.length > 0) {
      for (const member of room.members) {
        await User.updateOne({ regNo: member.regNo }, { $unset: { assignedRoom: "" } });
      }
    }

    await Room.findByIdAndDelete(req.params.id);
    res.json({ msg: "Room deleted and students unassigned" });
  } catch (err) {
    console.error("Delete Room Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
