const slotService = require("../services/slotService");
const Log = require("../models/Log");
const mongoose = require("mongoose");


const createSlot = async (req, res) => {
  try {
    const slot = await slotService.createSlot(req.body.slotNumber);
    res.status(201).json(slot);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const getSlots = async (req, res) => {
  try {
    const slots = await slotService.getAllSlots();
    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSlot = async (req, res) => {
  try {
    const slot = await slotService.getSlotById(req.params.id);
    res.status(200).json(slot);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};


const updateSlot = async (req, res) => {
  try {
    const slot = await slotService.updateSlotById(req.params.id, req.body);
    res.status(200).json(slot);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const deleteSlot = async (req, res) => {
  try {
    const result = await slotService.deleteSlotById(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};


const getAvailableSlots = async (req, res) => {
  try {
    const slots = await slotService.getAvailableSlots();
    res.status(200).json(slots);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const occupySlotController = async (req, res) => {
  try {
    const slot = await slotService.occupySlot(req.params.id);
    res.status(200).json(slot);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const freeSlotController = async (req, res) => {
  try {
    const slot = await slotService.freeSlot(req.params.id);
    res.status(200).json(slot);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const reserveSlot = async (req, res) => {
  try {
    const { slotId, userId, vehicleId } = req.body;


    if (!mongoose.Types.ObjectId.isValid(slotId)) throw new Error("Invalid slotId");
    if (!mongoose.Types.ObjectId.isValid(userId)) throw new Error("Invalid userId");
    if (!mongoose.Types.ObjectId.isValid(vehicleId)) throw new Error("Invalid vehicleId");


    const slot = await slotService.reserveSlot({ slotId, userId, vehicleId });

    const log = await Log.create({
      slotId: slot._id,
      userId: slot.userId,
      vehicleId: slot.vehicleId,
      entryTime: null,
      exitTime: null
    });

    res.json({ message: "Slot reserved", slot, log });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = {
  createSlot,
  getSlots,
  getSlot,
  updateSlot,
  deleteSlot,
  getAvailableSlots,
  occupySlotController,
  freeSlotController,
  reserveSlot
};
