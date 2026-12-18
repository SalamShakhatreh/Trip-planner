const express = require("express");
const router = express.Router();

const {
    createTrip,
    getMyTrips,
    getTripById,
    updateTrip,
    deleteTrip,
    getAllTrips,
    shareTrip,
    unshareTrip,
    getSharedTrip
} = require("../controllers/tripController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/", authMiddleware, createTrip);
router.get("/", authMiddleware, getMyTrips);
router.get("/admin/all", authMiddleware, adminMiddleware, getAllTrips);
router.get("/shared/:shareId", getSharedTrip);
router.get("/:id", authMiddleware, getTripById);
router.post("/:id/share", authMiddleware, shareTrip);
router.delete("/:id/share", authMiddleware, unshareTrip);
router.put("/:id", authMiddleware, updateTrip);
router.delete("/:id", authMiddleware, deleteTrip);

module.exports = router;