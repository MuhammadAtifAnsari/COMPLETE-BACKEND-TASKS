import mongoose from "mongoose";
import 'dotenv/config';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);

let connectDb = async () => {
    try {
     
        if(!process.env.MONGODB_URI) {
            console.log('error in fetching MONGODB_URI');
            throw new Error('MONGODB_URI is missing');
        }

        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MONGODB_URI connect successfully!');
        
    } catch (error) {
        console.log(error);
        console.log('error in connected to db');
        throw error;
    }
}

export default connectDb;