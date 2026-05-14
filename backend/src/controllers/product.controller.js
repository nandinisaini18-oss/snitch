import productModel from "../models/product.model.js"
import { uploadFile } from "../services/storage.service.js"

export async function createProduct(req , res) {
    const {title , description , priceAmount , priceCurrency} = req.body
    console.log("BODY:", req.body)

    const seller = req.user

    const image = await Promise.all(req.files.map(async (file) => {
        return await uploadFile({
            buffer : file.buffer,
            fileName : file.originalname
        })
    }))
    console.log(priceAmount)

    const product = await productModel.create({
        title,
        description,
        price: {
            amount: String(priceAmount),
            currency: priceCurrency || "INR"
        },
        image ,
        seller : seller._id
    })

    res.status(200).json({
        message : "product created successfully",
        success : true,
        product
    })

}

export async function getSellerProducts(req , res){
    const seller = req.user

    const products = await productModel.find({seller : seller._id})

    res.status(200).json({
        message : "products fetched successfully",
        success : true,
        products
    })
}

export async function getAllProducts(req , res){
    const products = await productModel.find()
    return res.status(200).json({
        message : "products fetched successfully",
        products
    })
}

export async function getProductDetails(req , res){
    const productId = req.params.productId

    const product = await productModel.findById(productId)

    res.status(200).json({
        message : "product details fetched successfully",
        product
    })
}