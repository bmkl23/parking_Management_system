const mongoose = require("mongoose");
const User = require("./models/User");
require("dotenv").config();
const dbConnection = require("./config/dbConnection");

dbConnection();

async function createDefaultAdmin() {
  try {
    const adminExists = await User.findOne({ email: "admin@parking.com" });

    if (!adminExists) {
      await User.create({
        name: "Nimalasiri",
        email: "admin@parking.com",
        mobile: "0710000000",
        password: "admin123",  
        role: "ADMIN"
      });

      console.log("Default Admin Created Successfully!");
    } else {
      console.log("ℹ Admin already exists.");
    }

    process.exit();
  } catch (error) {
    console.error(" Error creating admin:", error);
    process.exit(1);
  }
}

createDefaultAdmin();
