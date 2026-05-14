import axios from 'axios'

const cartApi = axios.create({
    baseURL : "/api/cart",
    withCredentials : true
})

export async function addToCart({productId}){
    const response = await cartApi.post(`/add/${productId}`)

    return response.data
}

export async function getCart(){
    const response = await cartApi.get("/")
    return response.data
}

export async function incrementCartQuantity({productId}){
    const response = await cartApi.patch(`/quantity/increment/${productId}`)
    return response.data
}

export async function decrementCartQuantity({productId}){
    const response = await cartApi.patch(`/quantity/decrement/${productId}`)
    return response.data
}

export async function createOrder(){
    const response = await cartApi.post("/payment/create/order")
    return response.data
}

export async function verifyCartOrder({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
    const response = await cartApi.post("/payment/verify/order", {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
    })

    return response.data
}