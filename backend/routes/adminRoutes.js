const express = require("express");
const router = express.Router();
const admin = require("../controllers/adminController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.use(auth, role("admin"));

// Dashboard
router.get("/dashboard", admin.getDashboard);

// Users
router.get("/users", admin.getAllUsers);
router.post("/users", admin.addStudent);
router.delete("/users/:id", admin.deleteUser); // Delete student

// Queries
router.get("/queries", admin.getAllQueries);
router.put("/queries/:id", admin.updateQueryStatus);
router.post("/queries/:id/respond", admin.respondToQuery);

// Laundry
router.get("/laundry", admin.getAllLaundry);
router.put("/laundry/:id", admin.updateLaundryStatus);

// Menu
router.get("/menu", admin.getMenu);
router.post("/menu", admin.addMenu);
router.put("/menu/:id", admin.updateMenu);
router.delete("/menu/:id", admin.deleteMenu); // ✅ new delete route

module.exports = router;
