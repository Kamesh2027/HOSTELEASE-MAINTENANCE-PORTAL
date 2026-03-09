const Menu = require("../models/Menu");

exports.getMenu = async (req, res) => {
  try { const menu = await Menu.find(); res.json(menu); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.addMenu = async (req, res) => {
  try { const m = await Menu.create(req.body); res.json(m); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.updateMenu = async (req, res) => {
  try { const m = await Menu.findByIdAndUpdate(req.params.id, req.body, { new: true }); res.json(m); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};

exports.deleteMenu = async (req, res) => {
  try { await Menu.findByIdAndDelete(req.params.id); res.json({ msg: "Deleted" }); }
  catch (err) { console.error(err); res.status(500).json({ msg: "Server error" }); }
};
