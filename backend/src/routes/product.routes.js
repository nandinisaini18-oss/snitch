import {Router} from "express"
import { authenticateSeller } from "../middlewares/auth.middleware.js"
import { createProduct , getSellerProducts , getAllProducts , getProductDetails} from "../controllers/product.controller.js"
import multer, { memoryStorage } from "multer"

const upload = multer({
    storage : memoryStorage(),
    limits : {
        fileSize : 5*1024*1024
    }
})

const productRouter = Router()

productRouter.post("/create" , authenticateSeller , upload.array("image" , 7) , createProduct)

productRouter.get("/" , authenticateSeller , getSellerProducts)

productRouter.get("/all" , getAllProducts)

productRouter.get("/:productId" , getProductDetails)

export default productRouter