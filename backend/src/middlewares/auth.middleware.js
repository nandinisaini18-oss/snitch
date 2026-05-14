import jwt from "jsonwebtoken"
import { config } from "../config/config.js"
import userModel from "../models/user.model.js"

export async function authenticateUser(req , res , next){
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message : "unauthorized access"
        })
    }

    try{

        const decoded = jwt.verify(token , config.JWT_SECRET)
        req.user = decoded
        next()

    }catch(err){
        console.log(err.message)
    }
}

export async function authenticateSeller(req , res , next){
    const token = req.cookies.token

    if(!token){
        return res.status(401).json({
            message : "unauthorized access"
        })
    }

    try{
        const decoded = jwt.verify(token , config.JWT_SECRET)

        const userId = decoded.id

        const user = await userModel.findById(userId)

        if(!user){
            return res.status(401).json({
                message : "user not found"
            })
        }

        if(user.role !== "seller"){
            return res.status(403).json({
                message : "forbidden content"
            })
        }

        req.user = user

        next()
    }catch(err){
        console.log(err)
        return err.message
    }
}