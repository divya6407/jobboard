import jwt from 'jsonwebtoken';
import User from '../models/user.js'


export const protect = async (req,res,next)=>{
    let token;

    if(req.headers.authorization?.startsWith('Bearer')){
        token=req.headers.authorization.split(' ')[1];
    }

    if(!token){
        return res.status(401).json({
            success:false,
            message:"not authorized - no token is provided",
        });
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');

        if(!req.user){
            return res.status(401).json({
                success:false,
                message:'user belong to this token no longer exists',
            });
        }
        next();
    }
    catch(err){
        err.name==='TokenExpiredError'?"Token has expired -please log in again":"Invalid token";
        return res.status(401).json({success:false,message:err.message});
    }
};


export const authorize = (...roles)=>{
    
    return (req,res,next)=>{
    if(!roles.includes(req.user.role)){
        return res.status(403).json({
            success:false,
            message:`Role ${req.user.role} is not authorized to access this resource`,
        });
    }
    next();
    }
};