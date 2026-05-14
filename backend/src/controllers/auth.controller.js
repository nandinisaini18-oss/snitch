import userModel from "../models/user.model.js"
import jwt from "jsonwebtoken"
import {config} from "../config/config.js"

async function tokenResponse(user , res , message){
    const token = jwt.sign({
        id : user._id
        },config.JWT_SECRET,
        {expiresIn : "7d"}
    )

    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",   
        secure: false      
    });

    res.status(200).json({
        message ,
        success : true,
        user : {
            id : user._id,
            fullname : user.fullname,
            email : user.email,
            role : user.role,
        }
    })
}

export async function register(req , res) {
    try{
        const {fullname , email , password , contact , isSeller} = req.body

        const isUserExist = await userModel.findOne({email})

        if(isUserExist){
            return res.status(400).json({
                message : "user with this email already exists"
            })
        }

        const user = await userModel.create({
            fullname , 
            email,
            password,
            contact,
            role : isSeller? "seller" : "buyer"
        })

        await tokenResponse(user , res , "user registered successfully")

    }catch(err){
        console.log(err)
        return res.status(500).json({ message: "Server error" });
    }
}

export async function login(req , res) {
    try{
        const {email , password} = req.body

        const user = await userModel.findOne({email})

        if(!user){
            return res.status(404).json({
                message : "user not found"
            })
        }

        const isPasswordMatched = await user.comparePassword(password)

        if(!isPasswordMatched){
            return res.status(404).json({
                message : "invalid credentials"
            })
        }

        await tokenResponse(user , res , "user loggedIn successfully")
    }catch(err){
        console.log(err)
        return res.status(500).json({message : "server error"})
    }
}

export async function getMe(req , res){
    const userId = req.user.id
    const user = await userModel.findById(userId)

    return res.status(200).json({
        message : "user deatils fetched successfully",
        user : {
            id : user._id,
            fullname : user.fullname,
            email : user.email,
            role : user.role,
        }
    })
}

export async function googleCallback(req , res){
    const {id , displayName , emails , photos} = req.user

    const email = emails[0].value
    const profile = photos[0].value

    let user = await userModel.findOne({email})

    if(!user){
        user = await userModel.create({
            fullname : displayName,
            email : email,
            googleId : id
        })
    }

    const token = jwt.sign({
        id : user._id
    },config.JWT_SECRET,
    {expiresIn : "7d"}
)

    res.cookie("token" , token)
    res.redirect("http://localhost:5173/")
}