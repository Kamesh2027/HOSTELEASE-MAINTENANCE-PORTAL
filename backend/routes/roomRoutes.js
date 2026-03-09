// routes/roomRoutes.js
const express = require("express");
const router = express.Router();
const roomController = require("../controllers/roomController");
// Admin: reject room join request
router.post("/:id/reject-request", roomController.rejectRoomRequest);
// Admin: view room join requests
router.get("/:id/requests", roomController.getRoomRequests);
// Room join request
router.post("/:id/request", roomController.requestRoomJoin);

router.get("/", roomController.getRooms);
router.post("/", roomController.addRoom);
// POST /api/rooms/:id/add-student  (frontend uses this)
router.post("/:id/add-student", roomController.addStudentToRoom);

// remove student and delete
router.delete("/:roomId/student/:studentId", roomController.removeStudent);
router.delete("/:id", roomController.deleteRoom);

module.exports = router;
