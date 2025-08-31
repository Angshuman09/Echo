import mongoose from 'mongoose';

export const db = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log(`mongodb connection successfull.`);
    } catch (error) {
        console.log(`error in connecting mongodb: ${error.message}`);
    }
}