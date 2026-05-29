import mongoose from 'mongoose'


async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("db connected successfully");
        
    } catch (err) {
        console.log("db connection error",err);
        
    }
}

export default connectDB