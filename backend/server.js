const express = require("express");
const cors = require("cors");

/* Database Connection */

const connectDB = require("./config/db");

/* Routes */

const outpassRoutes = require("./routes/outpassRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

/* Middleware */

app.use(cors());
app.use(express.json());

/* Connect MongoDB */

connectDB();

/* API Routes */

app.use("/api/outpass", outpassRoutes);
app.use("/api/auth", authRoutes);

/* Start Server */

app.listen(5000, () => {

console.log("Server running on port 5000");

});