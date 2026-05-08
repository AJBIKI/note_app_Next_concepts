import mongoose from "mongoose";

export const connectDb= async()=>{
    try {
        // await mongoose.connect(process.env.MONGODB_URI)
        await mongoose.connect("mongodb://localhost:27017/notes-app")
        console.log("Database connected successfully");
        
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;
    }
}