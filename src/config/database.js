import mongoose from "mongoose";


export const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected Db")
    } catch (e) {
        console.log("Database connection error:", e.message);
        

    }


}



