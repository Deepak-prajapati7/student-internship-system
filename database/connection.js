const mongoose = require("mongoose");

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/internflow";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      maxPoolSize: 50,
      minPoolSize: 10,
    });
    console.log(`[DB] MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error("[DB] MongoDB connection error:", error.message);
    process.exit(1);
  }
};

const gracefulShutdown = async (signal) => {
  console.log(`\n[DB] ${signal} received. Closing MongoDB connection...`);
  await mongoose.connection.close();
  console.log("[DB] MongoDB connection closed.");
  process.exit(0);
};

process.on("SIGINT", () => gracefulShutdown("SIGINT"));
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));

mongoose.connection.on("disconnected", () =>
  console.warn("[DB] MongoDB disconnected")
);
mongoose.connection.on("error", (err) =>
  console.error("[DB] MongoDB error:", err)
);

module.exports = { connectDB, mongoose };