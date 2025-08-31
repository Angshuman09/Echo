import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.routes.js'
import { db } from './db/db.js';
const app = express();


dotenv.config();
const port = process.env.PORT || 4000;

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use('/api/auth',authRoutes);

app.listen(port,()=>{
    db();
    console.log(`app is running at the port ${port}`);
})