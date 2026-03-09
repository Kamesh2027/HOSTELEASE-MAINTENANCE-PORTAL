const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const laundryController = require("../controllers/laundryController");

// Student
router.post("/", auth, role("student"), laundryController.createLaundry);
router.get("/my", auth, role("student"), laundryController.getMyLaundry);

// Admin
router.get("/", auth, role("admin"), laundryController.getAllLaundry);
router.put("/:id", auth, role("admin"), laundryController.updateLaundryStatus);

module.exports = router;
