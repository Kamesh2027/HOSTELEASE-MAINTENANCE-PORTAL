// Delete a user (student)
exports.deleteUser = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ msg: "User not found" });
    res.json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    console.error("Delete User Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
// Respond to a query
exports.respondToQuery = async (req, res) => {
  try {
    const q = await Query.findByIdAndUpdate(
      req.params.id,
      { response: req.body.response },
      { new: true }
    );
    res.json(q);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
// Add a new student (admin only)
exports.addStudent = async (req, res) => {
  try {
    const { name, regNo, email } = req.body;
    if (!name || !regNo || !email) {
      return res.status(400).json({ msg: "Name, regNo, and email are required" });
    }
    // Check uniqueness
    const existingEmail = await User.findOne({ email });
    if (existingEmail) return res.status(400).json({ msg: "Email already exists" });
    const existingRegNo = await User.findOne({ regNo });
    if (existingRegNo) return res.status(400).json({ msg: "RegNo already exists" });
    // Default password (should be changed by student later)
    const password = "password";
    const user = await User.create({ name, regNo, email, password, role: "student" });
    res.status(201).json({ msg: "Student added", user: { name, regNo, email } });
  } catch (err) {
    console.error("Add Student Error:", err);
    res.status(500).json({ msg: "Server error" });
  }
};
const User = require("../models/User");
const Room = require("../models/Room");
const Query = require("../models/Query");
const Laundry = require("../models/Laundry");
const Menu = require("../models/Menu");

// ---------------- DASHBOARD ----------------
exports.getDashboard = async (req, res) => {
  try {
    const users = await User.countDocuments({ role: "student" });
    const rooms = await Room.countDocuments();
    const queries = await Query.countDocuments();
    const laundry = await Laundry.countDocuments();
    res.json({ users, rooms, queries, laundry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ---------------- USERS ----------------
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ---------------- QUERIES ----------------
exports.getAllQueries = async (req, res) => {
  try {
    const queries = await Query.find().populate("student", "name email");
    res.json(queries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.updateQueryStatus = async (req, res) => {
  try {
    const q = await Query.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(q);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ---------------- LAUNDRY ----------------
exports.getAllLaundry = async (req, res) => {
  try {
    const l = await Laundry.find().populate("student", "name email");
    res.json(l);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

exports.updateLaundryStatus = async (req, res) => {
  try {
    const l = await Laundry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(l);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ---------------- MENU ----------------

// ✅ Get all menu items
exports.getMenu = async (req, res) => {
  try {
    const menu = await Menu.find();
    res.json(menu);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ✅ Add a new menu (only 1 per day)
exports.addMenu = async (req, res) => {
  try {
    const { day, breakfast, lunch, dinner } = req.body;

    if (!day || !breakfast || !lunch || !dinner) {
      return res.status(400).json({
        error: "All fields (day, breakfast, lunch, dinner) are required.",
      });
    }

    const existing = await Menu.findOne({ day });
    if (existing) {
      return res.status(400).json({
        error: `${day} menu already exists. Only one menu per day allowed.`,
      });
    }

    const newMenu = new Menu({
      day,
      breakfast: Array.isArray(breakfast)
        ? breakfast
        : breakfast.split("\n").map((i) => i.trim()).filter(Boolean),
      lunch: Array.isArray(lunch)
        ? lunch
        : lunch.split("\n").map((i) => i.trim()).filter(Boolean),
      dinner: Array.isArray(dinner)
        ? dinner
        : dinner.split("\n").map((i) => i.trim()).filter(Boolean),
    });

    await newMenu.save();
    res.json({ success: true, message: "Menu added successfully", menu: newMenu });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ✅ Update existing menu
exports.updateMenu = async (req, res) => {
  try {
    const { breakfast, lunch, dinner } = req.body;

    if (!breakfast || !lunch || !dinner) {
      return res
        .status(400)
        .json({ error: "All fields (breakfast, lunch, dinner) are required." });
    }

    const updated = await Menu.findByIdAndUpdate(
      req.params.id,
      {
        breakfast: Array.isArray(breakfast)
          ? breakfast
          : breakfast.split("\n").map((i) => i.trim()).filter(Boolean),
        lunch: Array.isArray(lunch)
          ? lunch
          : lunch.split("\n").map((i) => i.trim()).filter(Boolean),
        dinner: Array.isArray(dinner)
          ? dinner
          : dinner.split("\n").map((i) => i.trim()).filter(Boolean),
      },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: "Menu not found" });

    res.json({ success: true, message: "Menu updated successfully", menu: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ✅ Delete menu
exports.deleteMenu = async (req, res) => {
  try {
    const deleted = await Menu.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Menu not found" });
    res.json({ success: true, message: "Menu deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
