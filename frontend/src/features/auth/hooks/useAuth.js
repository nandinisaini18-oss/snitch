import { setUser , setLoading , seterror } from "../state/auth.slice";
import { register , login, getMe} from "../services/auth.api";
import {useDispatch} from "react-redux"

export const useAuth = ()=>{
    const dispatch = useDispatch()

    async function handleRegister({fullname , email , password , contact , isSeller = false}){
        const data = await register({fullname , email , password , contact , isSeller})
        dispatch(setUser(data.user))
        return data.user
    }

    async function handleLogin({email , password}){
        const data = await login({email , password})
        dispatch(setUser(data.user))
        return data.user
    }

    async function handleGetMe(){
        try {
            dispatch(setLoading(true))  

            const data = await getMe()

            dispatch(setUser(data.user))
        } catch (error) {
            dispatch(setUser(null))
        } finally {
            dispatch(setLoading(false))  
        }
    }

    return {handleRegister , handleLogin , handleGetMe}
}