import mongoose from "mongoose";
import mongoosefrom  from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/Food_Delivery_App');
        console.log('DB Connected');
    } catch (error) {
        console.log('DB Connection Error:', error);
        process.exit(1);
    }
}