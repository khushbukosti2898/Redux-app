import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cartItems: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const item = action.payload
            const existingItem = state.cartItems.find((c) => c.id === item.id)
            if (existingItem) {
                existingItem.quantity += 1
            } else {
                state.cartItems.push({ ...item, quantity: 1 })
            }

        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter((i) => i.id !== action.payload.id)
        },
        updateQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.cartItems.find((c) => c.id === id)
            if (item) {
                item.quantity = quantity
            }
        },
    }
})

export const { addToCart, removeFromCart, updateQuantity } = cartSlice.actions
export default cartSlice.reducer

export const cartSelector = ((state) => state.cart.cartItems)
export const cartCountSelector = ((state) => state.cart.cartItems.length)