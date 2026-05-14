import {setsellerProducts, setProducts} from "../state/product.slice"
import { createProduct , getAllProducts, getProductDetails, getSellerProducts } from "../services/product.api"
import {useDispatch} from "react-redux"

export const useProduct = () => {
    const dispatch = useDispatch()

    async function handleCreateProduct(formData){
        const data = await createProduct(formData)
        return data.products
    }

    async function handlegetSellerProducts(){
        const data = await getSellerProducts()
        dispatch(setsellerProducts(data.products))
        return data.products
    }

    async function handleGetAllProducts(){
        const data = await getAllProducts()
        dispatch(setProducts(data.products))
        return data.products
    }

    async function handlegetproductDetails(productId){
        const data = await getProductDetails(productId)
        return data.product
    }

    return {handleCreateProduct , handlegetSellerProducts , handleGetAllProducts, handlegetproductDetails}
}