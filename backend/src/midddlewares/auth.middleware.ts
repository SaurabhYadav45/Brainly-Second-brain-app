import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"

import dotenv from "dotenv"
import { decode } from "punycode";
dotenv.config();

// to add new property in request object
declare module "express-serve-static-core"{
    interface Request{
        userId:string
    }
}

// define type for payload
interface JwtPayload{
    userId:string
}

export const authMiddleware = async(req:Request, res:Response, next:NextFunction)=>{
    try {
        const token = req.cookies.token
        if(!token){
            return res.status(401).json({
                message:"Access denied. No token provided."
            })
        }

        // Verify token
        const secret = process.env.JWT_SECRET;
        if (!secret) throw new Error("JWT_SECRET not defined in .env");
        const decoded = jwt.verify(token, secret) as JwtPayload

        // Attach userId to request
        req.userId = decoded.userId

        // continue
        next();
    } catch (error) {
        console.log("Auth error", error)
        res.status(401).json({
            success:false,
            message:"Invalid or Expired token"
        })
    }
}