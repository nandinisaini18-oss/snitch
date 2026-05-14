import axios from "axios"

const authApi = axios.create({
    baseURL : "/api/auth",
    withCredentials : true
})

export async function register({fullname , email , password , contact , isSeller}){
    const response = await authApi.post("/register" , {
        fullname , email , password , contact , isSeller
    })

    return response.data
}

export async function login({email , password}){
    const response = await authApi.post("/login" , {
        email,
        password
    })

    return response.data
}

export async function getMe(){
    const response = await authApi.get("/get-me")
    return response.data
}