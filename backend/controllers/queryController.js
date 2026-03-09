const Query = require("../models/Query");

exports.createQuery = async (req, res) => {
  try {
    const q = await Query.create({ student: req.user._id, subject: req.body.subject, description: req.body.description, category: req.body.category });
    res.json(q);
  } catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.getMyQueries = async (req, res) => {
  try { const q = await Query.find({ student: req.user._id }).populate("student","name email"); res.json(q); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.getAllQueries = async (req, res) => {
  try { const q = await Query.find().populate("student","name email"); res.json(q); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.updateQueryStatus = async (req, res) => {
  try { const q = await Query.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }); res.json(q); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};
