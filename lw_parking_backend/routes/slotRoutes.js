const express = require("express");
const router = express.Router();
const slotController = require("../controllers/slotController");

router.get("/", slotController.getSlots);
router.get("/available", slotController.getAvailableSlots);
router.post("/reserve", slotController.reserveSlot);
router.get("/:id", slotController.getSlot);

router.post("/", slotController.createSlot);
router.put("/:id", slotController.updateSlot);
router.delete("/:id", slotController.deleteSlot);

module.exports = router;
