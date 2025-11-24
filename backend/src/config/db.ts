import mongoose from "mongoose"

const connectDB = async()=>{
    try {
        const uri = process.env.MONGO_URI
        if(!uri){
            throw new Error("MONGO URI is Missing..")
        }

        await mongoose.connect(uri)
        console.log("✅ MongoDB Connected Successfully")
    } catch (error) {
        console.log("❌ MongoDB Connnection Error", error)
        process.exit(1);
    }
}

export default connectDB