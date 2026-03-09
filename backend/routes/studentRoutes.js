const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const studentController = require("../controllers/studentController");

// Protect all routes → only student
router.use(auth, role("student"));

router.get("/profile", studentController.getProfile);
router.get("/room", studentController.getRoom);
router.get("/menu", studentController.getMenu);

router.post("/queries", studentController.createQuery);
router.get("/queries", studentController.getMyQueries);

router.post("/laundry", studentController.createLaundry);
router.get("/laundry", studentController.getMyLaundry);

module.exports = router;
