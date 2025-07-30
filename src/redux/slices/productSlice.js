import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    productList: []
}

const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setProducts: (state, action) => {
            state.productList = action.payload
        }
    }
})

export const { setProducts } = productSlice.actions;
export default productSlice.reducer

export const productSelector = ((state) => state.product.productList)
