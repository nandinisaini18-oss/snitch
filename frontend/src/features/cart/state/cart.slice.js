import { createSlice } from "@reduxjs/toolkit"

const cartSlice = createSlice({
    name : "cart",
    initialState : {
        items : []
    },
    reducers : {
        setCart : (state , action) => {
            state.items = action.payload
        },
        addItem : (state , action) => {
            state.items = action.payload
        },
        incrementQuantity : (state , action) => {
            const productId = action.payload
            state.items = (state.items.map(item => {
                if(item.product._id === productId){
                    return {...items , quantity : items.quantity + 1}
                }else{
                    return item
                }
            }))
        },
        decrementQuantity : (state , action) => {
            const productId = action.payload
            state.items = (state.items.map(item => {
                if(item.product._id === productId){
                    return {...items , quantity : items.quantity - 1}
                }else{
                    return item
                }
            }))
        }
    }
})

export const {setCart , addItem , incrementQuantity , decrementQuantity} = cartSlice.actions

export default cartSlice.reducer