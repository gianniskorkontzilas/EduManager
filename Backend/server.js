const express = require("express");
const cors = require("cors");
require("dotenv").config();
const morgan = require("morgan");
const logger  = require("./utils/logger"); // logger για το logging

// Import routes
const courseRoutes = require("./routes/courseRoutes");
const studentRoutes = require("./routes/studentRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const healthCheckRoutes =require("./routes/healthCheckRoutes");
const reportsRoutes = require("./routes/reportsRoutes");


// Import DB connection
const connectDB = require("./config/db");

// Import Custom API Logger Middleware
const apiLogger = require("./middleware/apiLogger");

const app = express();

app.get("/", (req, res) => {
  res.send("Welcome to the Student Management App API!");
});

// Use middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.use(morgan(":method :url :status :response-time ms - :res[content-length]"));


// Use Custom API Logger Middleware
app.use(apiLogger); 

// Connect to DB
connectDB();

// Use Routes
app.use("/api/courses", courseRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportsRoutes);

app.use(healthCheckRoutes);

// Error Handling Middleware
app.use((err, req, res, next) => {
  if (!err) return next(); 
    logger.error({
        message: err.message,
        stack: err.stack,
        method: req.method,
        path: req.path,
        params: req.params,
        query: req.query,
        body: req.method !== 'GET' ? req.body : undefined
    });

    res.status(500).json({ message: 'Internal server error' });
});

// Set the port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
