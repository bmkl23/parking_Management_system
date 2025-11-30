const express = require("express");
const cors = require("cors"); 
require("dotenv").config();
const dbConnection = require("./config/dbConnection");

const app = express();
app.use(express.json());
app.use(cors()); 


dbConnection();


const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const slotRoutes = require("./routes/slotRoutes");
app.use("/api/slots", slotRoutes);

const vehicleRoutes = require("./routes/vehicleRoutes");
app.use("/api/vehicles", vehicleRoutes);


app.use("/api/logs", require("./routes/logsRoutes"));



app.use((err, req, res, next) => {
  console.error(err); 
  res.status(400).json({ msg: err.message || "Something went wrong" });
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
