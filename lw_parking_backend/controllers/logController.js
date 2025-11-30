const logService = require("../services/logService");


const allocateSlot = async (req, res) => {
  try {
    const log = await logService.allocateSlot(req.body);
    res.status(201).json({ message: "Slot reserved", log });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


const markArrival = async (req, res) => {
  try {
    const log = await logService.markArrival(req.params.slotId);
    res.json({ message: "Arrival marked", log });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


const markExit = async (req, res) => {
  try {
    const log = await logService.markExit(req.params.slotId);
    res.json({ message: "Exit marked", log });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


const getLogs = async (req, res) => {
  try {
  
    const logs = await logService.getLogs(); 
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: "Server error fetching active logs" });
  }
};


const getAllLogs = async (req, res) => {
    try {
      
        const logs = await logService.getAllLogs();
        res.json(logs);
    } catch (err) {
        res.status(500).json({ message: "Server error fetching full history" });
    }
};


module.exports = { allocateSlot, markArrival, markExit, getLogs, getAllLogs };