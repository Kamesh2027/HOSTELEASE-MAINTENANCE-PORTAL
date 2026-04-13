const Laundry = require("../models/Laundry");

exports.createLaundry = async (req, res) => {
  try {
    const { items, date, time } = req.body;
    const l = await Laundry.create({ student: req.user._id, items, date, time });
    res.json(l);
  }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.getMyLaundry = async (req, res) => {
  try { const l = await Laundry.find({ student: req.user._id }).populate("student","name email"); res.json(l); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.getAllLaundry = async (req, res) => {
  try { const l = await Laundry.find().populate("student","name email"); res.json(l); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.updateLaundryStatus = async (req, res) => {
  try { const l = await Laundry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }); res.json(l); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};
