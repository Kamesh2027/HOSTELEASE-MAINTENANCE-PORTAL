const User = require("../models/User");
const Room = require("../models/Room");
const Query = require("../models/Query");
const Laundry = require("../models/Laundry");
const Menu = require("../models/Menu");

exports.getProfile = async (req, res) => {
  try { const user = await User.findById(req.user._id).select("-password"); res.json(user); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.getRoom = async (req, res) => {
  try {
    const room = await Room.findOne({ assignedTo: req.user._id });
    res.json(room);
  } catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.getMenu = async (req, res) => {
  try { const menu = await Menu.find(); res.json(menu); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.createQuery = async (req, res) => {
  try {
    const q = await Query.create({ student: req.user._id, subject: req.body.subject, description: req.body.description, category: req.body.category });
    res.json(q);
  } catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.getMyQueries = async (req, res) => {
  try { const q = await Query.find({ student: req.user._id }); res.json(q); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.createLaundry = async (req, res) => {
  try { const l = await Laundry.create({ student: req.user._id, items: req.body.items }); res.json(l); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.getMyLaundry = async (req, res) => {
  try { const l = await Laundry.find({ student: req.user._id }); res.json(l); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};
