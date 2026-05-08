import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  throw new Error("MONGO_URI is not defined. Ensure your environment file is named .env.local and contains MONGO_URI.");
}

export const connectDb = async () => {
  try {
    await mongoose.connect(mongoUri);
    // console.log(`Database connected successfully: ${mongoose.connection.host}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
};