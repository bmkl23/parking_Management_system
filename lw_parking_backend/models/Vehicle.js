const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  vehicleNumber: {
    type: String,
    required: true,
    unique: true,
  },
  vehicleType: {
    type: String,
    default: "Car", 
  },
  status: {
    type: String,
    enum: ["active", "removed"],
    default: "active",
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model("Vehicle", vehicleSchema);
