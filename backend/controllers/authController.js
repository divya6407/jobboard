import jwt from 'jsonwebtoken';
import asyncHandler from '../utils/asyncHandler.js';
import User from '../models/user.js';



const signToken =(id) =>{
    return jwt.sign({id},process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXPIRE || '7d',
    });
}


export const register = asyncHandler(async (req,res)=>{
    const {name,email,password,role}=req.body;
    if(!name||!email||!password){
        return res.status(400).json({
            success:false,
            message:'please provide name,email,and password',
        });
    }

    const existingUser = await User.findOne({email});
    if(existingUser){
        return res.status(400).json({
            success:false,
            message:'Email already registered',
        });
    }

    const user = await User.create({name,email,password,role});

    const token = signToken(user._id);
    
    res.status(201).json({
        success:true,
        token:token,
        user:{
            id:user._id,
            name:user.name,
            role:user.role,
        },
    });
});


export const login = asyncHandler(async (req,res)=>{
    const {email,password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            success:false,
            message:'please enter the email and password',
        });
    }

    const user = await User.findOne({email}).select("+password");

    if(!user || !(await user.comparePassword(password))){
        return res.status(400).json({
            success:false,
            message:"invalid email or password",
        });
    }


    const token = signToken(user._id);
    res.json({
        success:true,
        token:token,
        user:{
            id:user._id,
            name:user.name,
            role:user.role,
        },
    });
});


export const getMe = asyncHandler(async (req,res)=>{
    const user = await User.findById(req.user.id);
    res.json({success:true,data:user});
});
