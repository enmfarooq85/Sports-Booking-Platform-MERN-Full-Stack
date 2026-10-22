import mongoose from "mongoose";

import { MONGODB_URI } from "../secrets/secrets.js";

const connectDB = async () => {
  try {
    await mongoose.connect(`${MONGODB_URI}`, {
      connectTimeoutMS: 10000, // Give up initial connection after 10 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
      serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
    });
    console.log("📁 MONGODB connected successfully.");
  } catch (error) {
    console.log("🥲 MONGODB connection failed.", error);
    process.exit(1);
  }
};

export default connectDB;
