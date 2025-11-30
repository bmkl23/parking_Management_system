const Vehicle = require("../models/Vehicle");


const createVehicle = async ({ userId, vehicleNumber, vehicleType }) => {
  const existingVehicle = await Vehicle.findOne({ vehicleNumber });
  if (existingVehicle) {
    throw new Error("Vehicle with this number already exists");
  }

  const vehicle = await Vehicle.create({ userId, vehicleNumber, vehicleType, status: "active" });
  return vehicle;
};


const getVehicles = async (userId = null) => {
  if (userId) return await Vehicle.find({ userId, status: "active" });
  return await Vehicle.find({ status: "active" });
};


const getVehicleById = async (id) => {
  const vehicle = await Vehicle.findById(id);
  if (!vehicle) throw new Error("Vehicle not found");
  return vehicle;
};


const updateVehicle = async (id, updateData) => {
  const vehicle = await Vehicle.findByIdAndUpdate(id, updateData, { new: true });
  if (!vehicle) throw new Error("Vehicle not found");
  return vehicle;
};


const deleteVehicle = async (id) => {
  const vehicle = await Vehicle.findByIdAndUpdate(id, { status: "removed" }, { new: true });
  if (!vehicle) throw new Error("Vehicle not found");
  return vehicle;
};


const permanentDeleteVehicle = async (id) => {
  const vehicle = await Vehicle.findByIdAndDelete(id);
  if (!vehicle) throw new Error("Vehicle not found");
  return vehicle;
};

module.exports = {
  createVehicle,
  getVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle,           
  permanentDeleteVehicle, 
};

