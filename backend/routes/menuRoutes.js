const express = require("express");
const router = express.Router();
const menu = require("../controllers/menuController");
const auth = require("../middleware/auth");

router.get("/", auth, menu.getMenu); // both roles can view
module.exports = router;
