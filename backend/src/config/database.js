import mongoose from "mongoose"
import { config } from "./config.js"

async function connectToDB(){
    try{
        await mongoose.connect(config.MONGO_URI)
        console.log("Connected to database")
    }catch(err){
        console.log(err)
    }
}

export default connectToDB