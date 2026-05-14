import { setCart , addItem, incrementQuantity , decrementQuantity} from "../state/cart.slice";
import { addToCart, getCart, incrementCartQuantity , decrementCartQuantity , createOrder , verifyCartOrder} from "../service/cart.api";
import { useDispatch } from "react-redux";

export const useCart = () => {
    const dispatch = useDispatch()

    async function handleAddToCart({productId}){
        const data = await addToCart({productId})
        return data
    }

    async function handleGetCart() {
        const data = await getCart()
        dispatch(setCart(data.cart.items))
    }

    async function handleIncrementQuantity({productId}){
        const data = await incrementCartQuantity({productId})
        dispatch(setCart(data.cart.items))
    }

    async function handleDecrementQuantity({productId}){
        const data = await decrementCartQuantity({productId})
        dispatch(setCart(data.cart.items))
    }

    async function handleCreateOrder(){
        const data = await createOrder()
        return data.order
    }

    async function handleVerifyCartOrder({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
        const data = await verifyCartOrder({ razorpay_order_id, razorpay_payment_id, razorpay_signature })
        return data.success
    }
    
    return { handleAddToCart, handleGetCart , handleIncrementQuantity , handleDecrementQuantity , handleCreateOrder , handleVerifyCartOrder}
}