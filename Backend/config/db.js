const mongoose = require("mongoose");


//setup Database "Mongodb"

const connectDB = () => {
  mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/student-management-app")
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("MongoDB connection error:", err));
};

module.exports = connectDB;