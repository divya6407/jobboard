import mongoose from "mongoose";
import Application from "../models/application.js"; // add this

const connectdb = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        await Application.syncIndexes(); // add this
        console.log('✅ indexes synced');
        console.log(`✅ mongodb connected successfully ${conn.connection.host}`);
    } catch (err) {
        console.log(`❌ mongodb failed to connect ${err.message}`);
        process.exit(1);
    }
}

export default connectdb;