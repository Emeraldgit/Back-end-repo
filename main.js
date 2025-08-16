const express = require("express");
const connectDB = require("./config/db");
// import express from "express"
const dotenv = require("dotenv").config();
const colors = require("colors");
const taskRoutes = require("./routes/TaskRoutes");
const userRoutes = require("./routes/UserRoute");
const bodyParser = require("body-parser");
const cors = require("cors");
// import dotenv from "dotenv.config()"
connectDB();
const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use("/api/Task", taskRoutes);
app.use("/api/User", userRoutes);

const port = process.env.port;

app.listen(port, () => console.log(`server running on port ${port}`));
