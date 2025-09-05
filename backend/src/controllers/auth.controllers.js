import bcrypt from "bcryptjs";
import { User } from "../models/User.model.js";
import jwt from 'jsonwebtoken';

export const signup = async (req, res)=>{
    const {fullName, email, password} = req.body;
    try {
        if(!fullName || !email || !password){
            return res.status(400).json({message:`data field is requried`});
        }
    
        const regex = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/ 
        if(!regex.test(email)){
            return res.status(400).json({message:"Not a valid email"});
        }
    
        const isEmailExist = await User.findOne({email});
    
        if(isEmailExist){
            return res.status(400).json({message:"Email already exist"});
        }
    
        if(password.length<6){
            return res.status(400).json({message:"password atleast need 6 characters"});
        }
    
        const idx = Math.floor(Math.random()*100)+1;
    
        const randomPic = `https://avatar.iran.liara.run/public/${idx}`;
    
        const newUser = await User.create({
            fullName, email, password, profilePic: randomPic
        })
    
        const token = jwt.sign({userId:newUser._id},process.env.JWT_SECRET_KEY,{
            expiresIn:'7d'
        })
    
        res.cookie('token',token,{
            httpOnly:true,
            sameSite: "strict",
            maxAge: 7*24*60*60*1000,
            secure: process.env.NODE_ENV === "production"
        })
    
        res.status(201).json({success:true, user: newUser})
    } catch (error) {
        console.log(`error in signup controller: ${error.message}`);
        res.status(500).json({error:`error in signup controller: ${error.message}`})
    }
}

export const login = async (req, res)=>{
    try {
        const {email, password} = req.body;
        if(!email || !password) return res.status(401).json({error: "Email or password requried"});

        const user = await User.findOne({email}).select("-password");

        if(!user) return res.status(404).json({error: "User not found"});

        const isPasswordCorrect = await user.matchPassword(password);

        if(!isPasswordCorrect) return res.status(401).json({error: "Invalid password"});

        const token = jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,{
            expiresIn:'7d'
        })
    
        res.cookie('token',token,{
            httpOnly:true,
            sameSite: "strict",
            maxAge: 7*24*60*60*1000,
            secure: process.env.NODE_ENV === "production"
        })

        user = await user.findOne()

        res.status(200).json({success: true, user: user});

    } catch (error) {
         console.log(`error in login controller: ${error.message}`);
        res.status(500).json({error:`error in login controller: ${error.message}`})
    }
}

export const logout = async (req, res)=>{
    res.clearCookie("token");
    res.status(200).json({success: true, message: "logout successfully"});
}