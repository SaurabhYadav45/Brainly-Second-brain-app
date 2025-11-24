import UserModel from "../models/user.model.js"
import ContentModel from "../models/content.model.js"
// import Tag from "../models/tag.model.js"

import { Request, Response } from "express"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"


// Signup
export const signup = async(req:Request, res:Response)=>{
    const name = req.body.name
    const email = req.body.email
    const password = req.body.password

    try {
        // 1️⃣ check if user already exists
        const userExist = await UserModel.findOne({email})
        if(userExist){
            return res.status(400).json({ message:"User already exist" })
        }

        // 2️⃣ hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await UserModel.create({
            name:name,
            email:email,
            password:hashedPassword
        })
        console.log("User Signed Up Successfully")

        // 4️⃣ generate JWT token
        const JWT_SECRET = process.env.JWT_SECRET
        if(!JWT_SECRET){
            throw new Error("JWT_SECRET is not defined")
        }
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET as string,
            { expiresIn: "7d" }
        );

        // ✅ Send token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        
        // 5️⃣ send response
        res.status(201).json({
            success:true,
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("Signup error:", error);
        res.status(500).json({
            success:false,
            message:"Server Error"
        })
    }
}

// Login
export const login = async(req:Request, res:Response)=>{
    const {email, password} = req.body;

    try {
         // 1️⃣ check if user exists
        const user = await UserModel.findOne({email});
        if(!user){
            return res.status(400).json({
                message:"user doesn't exist"
            })
        }

        // match passowrd
        const isMatch = await bcrypt.compare(password, user.password)

        // create a token
        const JWT_SECRET = process.env.JWT_SECRET
        if(!JWT_SECRET){
            throw new Error("JWT_SECRET is not defined")
        }
        const token = await jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET as string,
            {expiresIn:"7d"}
        )

        // ✅ Send token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

         // 4️⃣ return success
        res.status(200).json({
            success:true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Server error" });
    }
}

// AddContent
export const addContent = async(req:Request, res:Response)=>{
    const { title, type, link, tags } = req.body;

    const userId = (req as any).userId

    if (!title || !type) {
      return res.status(400).json({ message: "Title and type are required" });
    }

    try {
        const content = await ContentModel.create({
            title,
            type,
            link,
            tags,
            userId,
        })

        console.log("Content Saved Successfully")
        res.status(201).json({
            success:true,
            message:"Content created successfully",
            content:content
        })
    } catch (error) {
        console.log("Failed to save content", error)
        res.status(500).json({
            message:"Server Error"
        })
    }
}

// FetchContent
export const getContent = async(req:Request, res:Response)=>{
    const userId = (req as any).userId
    try {
        const contents = await ContentModel.find({userId}).sort({createdAt: -1})
        res.status(200).json({
        success:true,
        message: "Contents fetched successfully",
        total: contents.length,
        contents,
    });
    } catch (error) {
        console.error("Failed to fetch contents:", error);
        res.status(500).json({success:false, message: "Server Error" });
    }
}

// DeleteContent
export const deleteContent = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params; // content id

    // 1️⃣ find the content
    const content = await ContentModel.findById(id);

    if (!content) {
      return res.status(404).json({ message: "Content not found" });
    }

    // 2️⃣ ensure user owns this content
    if (content.userId.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized action" });
    }

    // 3️⃣ delete content
    await content.deleteOne();

    res.status(200).json({success:true, message: "Content deleted successfully" });
  } catch (error) {
    console.error("❌ Failed to delete content:", error);
    res.status(500).json({success:false, message: "Server Error" });
  }
};

// TODO : Create a sharable link
// Share Link