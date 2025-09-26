const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
const MONGO_URI = process.env.MONGO_URI;
mongoose.connect(MONGO_URI)
    .then(() => console.log(" MongoDB Connected"))
    .catch((err) => console.error(" MongoDB Error:", err.message));
const disasterRoutes = require("./routes/disasterRoutes");
const emergencyRoutes = require("./routes/emergencyRoutes");
app.use("/api/disasters", disasterRoutes);
app.use("/api/emergency", emergencyRoutes);
app.get("/", (req, res) => {
    res.send(" Disaster Management System API Running...");
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
