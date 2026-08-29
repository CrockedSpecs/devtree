import mongoose from "mongoose";
import dns from 'dns';
export const connectDB = async () => {
    try {
        dns.setServers(['8.8.8.8'])
        const { connection } = await mongoose.connect(process.env.MONGO_URI)
        const url = `${connection.host}:${connection.port}`
        console.log(connection)

        console.log(`mongoDB connected in ${url}`)
    } catch (error) {
        console.log(error.message)
    }
}