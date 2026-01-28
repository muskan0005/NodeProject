const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ serve frontend
app.use(express.static(path.join(__dirname, "./frontend")));

// APIs
app.use("/api/auth", authRoutes);

// root → index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "./frontend/index.html"));
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(console.error);

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
