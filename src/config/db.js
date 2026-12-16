import mongoose from "mongoose";
import dns from "dns"
dns.setServers(['8.8.8.8', '1.1.1.1']);


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.URL);
        console.log("connect database successfully!")
    } catch (error) {
        console.log(`data base error ${error}`)
    }
}

export default connectDB;