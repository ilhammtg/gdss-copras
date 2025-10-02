import mongoose from "mongoose";
import { logger } from "../utils/logger.js";
import { env } from "../config/env.js";

export async function connectDB() {
  try {
    mongoose.set("strictQuery", true);
    await mongoose.connect(env.MONGODB_URI);
    logger.info("✅ MongoDB connected");
  } catch (err) {
    if (err instanceof Error) {
      // log error sebagai object + pesan string
      logger.error({ err }, "❌ MongoDB connection error");
    } else {
      logger.error({ err }, "❌ MongoDB connection error (non-error type)");
    }
    process.exit(1);
  }
}
