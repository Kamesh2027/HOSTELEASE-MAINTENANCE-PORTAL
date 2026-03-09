// routes/index.js
const express = require("express");
const router = express.Router();

router.use("/admin", require("./adminRoutes"));
router.use("/auth", require("./authRoutes"));
router.use("/student", require("./studentRoutes"));
router.use("/laundry", require("./laundryRoutes"));
router.use("/query", require("./queryRoutes"));
router.use("/rooms", require("./roomRoutes")); // ensures /api/rooms/* works
router.use("/menu", require("./menuRoutes"));

module.exports = router;
