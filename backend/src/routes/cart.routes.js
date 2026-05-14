import {Router} from "express"
import { authenticateUser } from "../middlewares/auth.middleware.js"
import { addToCart , getCart, incrementCartQuantity , decrementCartQuantity , createOrderController , verifyOrderController} from "../controllers/cart.controller.js"
const cartRouter = Router()

cartRouter.post("/add/:productId" , authenticateUser , addToCart)

cartRouter.get("/" , authenticateUser , getCart)

cartRouter.patch("/quantity/increment/:productId" , authenticateUser , incrementCartQuantity)

cartRouter.patch("/quantity/decrement/:productId" , authenticateUser , decrementCartQuantity)

cartRouter.post("/payment/create/order" , authenticateUser , createOrderController)

cartRouter.post("/payment/verify/order", authenticateUser, verifyOrderController)

export default cartRouter
