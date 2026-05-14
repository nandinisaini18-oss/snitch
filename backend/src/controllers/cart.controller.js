import cartModel from "../models/cart.model.js";
import productModel from "../models/product.model.js";
import mongoose from "mongoose"
import { createOrder } from "../services/payment.service.js";
import { config } from "../config/config.js";
import paymentModel from "../models/payment.model.js";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js";

async function getCartDetails(userId){
    let cart = await cartModel.aggregate([
    {
    $match: {
      user: new mongoose.Types.ObjectId(userId)
    }
  },
  {
    $unwind: "$items"
  },

  {
    $lookup: {
      from: "products",
      localField: "items.product",
      foreignField: "_id",
      as: "productDetails"
    }
  },

  {
    $unwind: "$productDetails"
  },

  {
    $addFields: {
      itemPrice: {
        $multiply: [
          "$items.quantity",
          {
            $toInt: "$productDetails.price.amount"
          }
        ]
      }
    }
  },

  {
    $group: {
      _id: "$_id",

      totalPrice: {
        $sum: "$itemPrice"
      },

      currency: {
        $first: "$productDetails.price.currency"
      },

      items: {
        $push: {
          quantity: "$items.quantity",
          product: "$productDetails"
        }
      }
    }
  }
    ])
    return cart[0]
}

export async function addToCart(req , res){
    const {productId} = req.params
    const userId = req.user.id

    const product = await productModel.findById(productId)

    if(!product){
        return res.status(404).json({
            message : "product not found"
        })
    }

    let cart = await cartModel.findOne({
        user : userId
    })

    if(!cart){
        cart = await cartModel.create({
            user : userId,
            items : []
        })
    }

    const isproductAlreadyInCart = cart.items.find(
        item => item.product.toString() === productId
    )

    if(isproductAlreadyInCart){
        isproductAlreadyInCart.quantity += 1
    }else{
        cart.items.push({
            product : productId,
            quantity : 1,
            price: Number(product.price.amount)
        })
    }

    await cart.save()

     res.status(200).json({
        message: "Product added to cart",
        cart
    })
}

export async function getCart(req , res){
    const user = req.user
    const userId = req.user.id

    let cart = await getCartDetails(userId)

    if (!cart) {
        cart = await cartModel.create({
            user: userId,
            items: []
        })
    }

    res.status(200).json({
        message : "cart fetched successfully",
        success : true,
        cart
    })
}

export async function incrementCartQuantity(req , res){
    const {productId} = req.params
    const userId = req.user.id

    const product = await productModel.findById(productId)

    if(!product){
        return res.status(404).json({
            message : "product not found"
        })
    }

    const cart = await cartModel.findOne({user : userId})

    if(!cart){
        return res.status(404).json({
            message : "cart not found"
        })
    }

    const quantityInCart = cart.items.find(item => item.product.toString() === productId)?.quantity || 0

    const updatedCart = await cartModel.findOneAndUpdate(
        { user: userId, "items.product": productId },
        { $inc: { "items.$.quantity": 1 } },
        { new: true }
    ).populate("items.product")

    res.status(200).json({
        message : "cart items increamented successfully",
        cart : updatedCart
    })
}

export async function decrementCartQuantity(req , res){
    const {productId} = req.params
    const userId = req.user.id

    const product = await productModel.findById(productId)

    if(!product){
        return res.status(404).json({
            message : "product not found"
        })
    }

    const cart = await cartModel.findOne({user : userId})

    if(!cart){
        return res.status(404).json({
            message : "cart not found"
        })
    }

    const quantityInCart = cart.items.find(item => item.product.toString() === productId)?.quantity 

    if (quantityInCart <= 1) {
        return res.status(400).json({
            message: "Minimum quantity is 1"
        })
    }

    const updatedCart = await cartModel.findOneAndUpdate(
        { user: userId, "items.product": productId },
        { $inc: { "items.$.quantity": -1 } },
        { new: true }
    ).populate("items.product")

    res.status(200).json({
        message : "cart items increamented successfully",
        cart : updatedCart
    })
}

export async function createOrderController(req , res){
    const cart = await getCartDetails(req.user.id)

    if(!cart){
        return res.status(404).json({
            message : "cart is empty",
            success : false
        })
    }

    const order = await createOrder({amount : cart.totalPrice , currency : cart.currency})

    const payment = await paymentModel.create({
        user: req.user.id,
        razorpay: {
            orderId: order.id,
        },
        price: {
            amount: cart.totalPrice,
            currency: cart.currency
        },
        orderItems: cart.items.map(item => ({
            title: item.product.title,
            productId: item.product._id,
            quantity: item.quantity,
            images: item.product.image,
            description: item.product.description,
            price: {
                amount: item.product.price.amount,
                currency: item.product.price.currency
            }
        }))
    })

    res.status(200).json({
        message : "order created successfully",
        success : true,
        order
    })
}

export const verifyOrderController = async (req, res) => {
    const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
    } = req.body

    const payment = await paymentModel.findOne({
        "razorpay.orderId": razorpay_order_id,
        status: "pending"
    })

    if (!payment) {
        return res.status(400).json({
            message: "Payment not found",
            success: false
        })
    }

    const isPaymentValid = validatePaymentVerification({
        order_id: razorpay_order_id,
        payment_id: razorpay_payment_id,
    }, razorpay_signature, config.RAZORPAY_KEY_SECRET)

    if (!isPaymentValid) {
        payment.status = "failed"
        await payment.save()

        return res.status(400).json({
            message: "Payment verification failed",
            success: false
        })
    }

    payment.status = "paid"

    payment.razorpay.paymentId = razorpay_payment_id
    payment.razorpay.signature = razorpay_signature

    await payment.save()

    return res.status(200).json({
        message: "Payment verified successfully",
        success: true
    })
}