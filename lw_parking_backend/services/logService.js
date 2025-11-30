const Log = require("../models/Log");
const Slot = require("../models/Slot");
const mongoose = require("mongoose");

const allocateSlot = async ({ slotId, userId, vehicleId }) => {
  if (!mongoose.Types.ObjectId.isValid(slotId)) throw new Error("Invalid slotId");
  if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error("Invalid userId");
  if (!mongoose.Types.ObjectId.isValid(vehicleId)) throw new Error("Invalid vehicleId");

  const slot = await Slot.findById(slotId);
  if (!slot) throw new Error("Slot not found");
  if (slot.status !== "available") throw new Error("Slot is not available");

  slot.status = "pending";
  slot.userId = userId;
  slot.vehicleId = vehicleId;
  await slot.save();

  const log = await Log.create({
    slotId,
    userId,
    vehicleId,
    entryTime: null,
    exitTime: null,
  });

  return log;
};


const markArrival = async (slotId) => {
  const slot = await Slot.findById(slotId);
  if (!slot) throw new Error("Slot not found");

  slot.status = "occupied";
  slot.enterTime = new Date();
  await slot.save();

  const log = await Log.findOne({ slotId, entryTime: null }).sort({ createdAt: -1 });
  if (!log) throw new Error("Log not found for this slot");

  log.entryTime = new Date();
  await log.save();

  return log;
};


const markExit = async (slotId) => {
  const slot = await Slot.findById(slotId);
  if (!slot) throw new Error("Slot not found");

  slot.status = "available";
  slot.userId = null;
  slot.vehicleId = null;
  slot.enterTime = null; 
  slot.exitTime = new Date(); 
  await slot.save();

  const log = await Log.findOne({ slotId, exitTime: null }).sort({ createdAt: -1 });
  if (!log) throw new Error("Log not found for this slot");

  log.exitTime = new Date(); 
  await log.save();

  return log;
};



const getLogs = async () => {
    return await Log.find({ exitTime: null }) 
    .sort({ createdAt: -1 })
    .populate("userId", "name email")
    .populate("vehicleId", "vehicleNumber")
    .populate("slotId", "slotNumber status");
};

const getAllLogs = async () => {
    return await Log.find() 
    .sort({ createdAt: -1 })
    .populate("userId", "name email")
    .populate("vehicleId", "vehicleNumber")
    .populate("slotId", "slotNumber status");
};


module.exports = { allocateSlot, markArrival, markExit, getLogs, getAllLogs };