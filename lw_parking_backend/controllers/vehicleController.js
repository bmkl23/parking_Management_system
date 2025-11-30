const vehicleService = require("../services/vehicleService");


const create = async (req, res) => {
  try {
    const { userId, vehicleNumber, vehicleType } = req.body;
    const vehicle = await vehicleService.createVehicle({ userId, vehicleNumber, vehicleType });
    res.status(201).json(vehicle);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const getAll = async (req, res) => {
  try {
    const userId = req.query.userId; // optional filter
    const vehicles = await vehicleService.getVehicles(userId);
    res.status(200).json(vehicles);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


const getById = async (req, res) => {
  try {
    const vehicle = await vehicleService.getVehicleById(req.params.id);
    res.status(200).json(vehicle);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};


const update = async (req, res) => {
  try {
    const vehicle = await vehicleService.updateVehicle(req.params.id, req.body);
    res.status(200).json(vehicle);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};


const remove = async (req, res) => {
  try {
    const vehicle = await vehicleService.permanentDeleteVehicle(req.params.id); // <-- call permanent delete
    res.status(200).json({ message: "Vehicle permanently deleted", vehicle });
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

module.exports = { create, getAll, getById, update, remove };
