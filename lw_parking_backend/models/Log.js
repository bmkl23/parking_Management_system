const mongoose = require("mongoose");

const logSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: true },
    slotId: { type: mongoose.Schema.Types.ObjectId, ref: "Slot", required: true },
    entryTime: { type: Date, default: null },
    exitTime: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Log || mongoose.model("Log", logSchema);
