import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/ecommerce");
    console.log(" MongoDB conectado");
  } catch (error) {
    console.log("Error Mongo:", error.message);
  }
};