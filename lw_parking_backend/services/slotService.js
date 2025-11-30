const Slot = require("../models/Slot");


const createSlot = async (slotNumber) => {
  const existing = await Slot.findOne({ slotNumber });
  if (existing) throw new Error("Slot already exists");
  return await Slot.create({ slotNumber });
};


const getAllSlots = async () => {
  return await Slot.find().populate("userId vehicleId", "name vehicleNumber vehicleType");
};


const getSlotById = async (id) => {
  const slot = await Slot.findById(id).populate("userId vehicleId", "name vehicleNumber vehicleType");
  if (!slot) throw new Error("Slot not found");
  return slot;
};


const updateSlotById = async (id, data) => {
  const slot = await Slot.findById(id);
  if (!slot) throw new Error("Slot not found");
  Object.assign(slot, data);
  return await slot.save();
};


const deleteSlotById = async (id) => {
  const slot = await Slot.findById(id);
  if (!slot) throw new Error("Slot not found");
  await slot.remove();
  return { message: "Slot removed successfully" };
};


const getAvailableSlots = async () => {
  return await Slot.find({ status: "available" });
};


const reserveSlot = async ({ slotId, userId, vehicleId }) => {
  if (!slotId || !userId || !vehicleId) throw new Error("All fields are required");

  const slot = await Slot.findById(slotId);
  if (!slot) throw new Error("Slot not found");
  if (slot.status !== "available") throw new Error("Slot is not available");

  slot.status = "pending";
  slot.userId = userId;
  slot.vehicleId = vehicleId;
  await slot.save();
  return slot;
};


const occupySlot = async (slotId) => {
  const slot = await Slot.findById(slotId);
  if (!slot) throw new Error("Slot not found");

  slot.status = "occupied";
  slot.enterTime = new Date();
  await slot.save();
  return slot;
};


const freeSlot = async (slotId) => {
  const slot = await Slot.findById(slotId);
  if (!slot) throw new Error("Slot not found");

  slot.status = "available";
  slot.exitTime = new Date();
  slot.userId = null;
  slot.vehicleId = null;
  slot.enterTime = null;
  await slot.save();
  return slot;
};

module.exports = {
  createSlot,
  getAllSlots,
  getSlotById,
  updateSlotById,
  deleteSlotById,
  getAvailableSlots,
  reserveSlot,
  occupySlot,
  freeSlot,
};
