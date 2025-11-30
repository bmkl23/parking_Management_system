const express = require("express");
const router = express.Router();
const logController = require("../controllers/logController"); // Assuming the controller exists


router.post("/allocate", logController.allocateSlot);

router.put("/arrive/:slotId", logController.markArrival);
router.put("/exit/:slotId", logController.markExit);

router.get("/", logController.getLogs);

router.get("/all-history", logController.getAllLogs);

module.exports = router;