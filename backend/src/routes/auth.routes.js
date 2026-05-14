import { Router } from "express"
import { register , login , getMe , googleCallback} from "../controllers/auth.controller.js"
import { registerValidator , loginValidator} from "../validator/auth.validator.js"
import passport from "passport"
import { authenticateUser } from "../middlewares/auth.middleware.js"
const authRouter = Router()

authRouter.post("/register" , registerValidator , register)

authRouter.post("/login" , loginValidator , login)

authRouter.get("/get-me" , authenticateUser , getMe)

authRouter.get("/google" , passport.authenticate("google" , {scope : ["profile" , "email"]}))

authRouter.get("/google/callback" , passport.authenticate("google" , {session : false}) , googleCallback)

export default authRouter