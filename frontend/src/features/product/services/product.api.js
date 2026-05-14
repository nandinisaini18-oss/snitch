import axios from "axios"

const productApi = axios.create({
    baseURL: "/api/product",
    withCredentials: true,
})

export async function createProduct(formData) {
    const response = await productApi.post("/create", formData)
    return response.data
}

export async function getSellerProducts() {
    const response = await productApi.get("/")
    return response.data
}

export async function getAllProducts(){
    const response = await productApi.get("/all")
    return response.data
}

export async function getProductDetails(productId){
    const response = await productApi.get(`/${productId}`)
    return response.data
}

