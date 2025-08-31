import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://kreamsr7:01858932@cluster0.jyw4d0q.mongodb.net/sample_supplies"
    );
    console.log("✅ Database connected successfully");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err);
  }
};

export default connectDB;

