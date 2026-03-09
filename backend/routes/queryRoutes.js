const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const queryController = require("../controllers/queryController");

// Student
router.post("/", auth, role("student"), queryController.createQuery);
router.get("/my", auth, role("student"), queryController.getMyQueries);

// Admin
router.get("/", auth, role("admin"), queryController.getAllQueries);
router.put("/:id", auth, role("admin"), queryController.updateQueryStatus);

module.exports = router;
