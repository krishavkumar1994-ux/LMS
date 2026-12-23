import mongoose from "mongoose";

const connectDB = async () => {
    try {
    await mongoose.connect(process.env.MONGO_URI || PORT);
    console.log(`MongoDB connected🔥🔥 PORT:- http://localhost:${process.env.PORT || PORT}`);
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
};

export { connectDB };