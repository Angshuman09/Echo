import dotenv from 'dotenv';
import {StreamChat} from 'stream-chat';
dotenv.config();


const api_key = process.env.STREAM_API_KEY;
const api_secret = process.env.STREAM_SECRET_KEY;


if(!api_key || !api_secret){
    console.error("Stream api key or secret is missing.");
}



