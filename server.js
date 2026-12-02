
require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");


const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");
const purchaseRoutes = require("./routes/purchaseRoutes");


const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();


app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Customer Management System API is running"
  });
});


app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/purchases", purchaseRoutes);


app.use((req, res, next) => {
  const error = new Error("API route not found");
  error.statusCode = 404;
  next(error);
});

// Centralized error handling (must be last)
app.use(errorMiddleware);


const PORT = process.env.PORT || 5000;


connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });
