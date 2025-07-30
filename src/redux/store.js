import { combineReducers, configureStore } from "@reduxjs/toolkit";
import persistReducer from "redux-persist/es/persistReducer";
import persistStore from "redux-persist/es/persistStore";
import storage from "redux-persist/lib/storage";

import userSlice from "../redux/slices/userSlice";
import productSlice from "../redux/slices/productSlice";
import cartSlice from "../redux/slices/cartSlice"

export const rootReducer = combineReducers({
    user: userSlice,
    product: productSlice,
    cart: cartSlice
})

const persistConfig = {
    key: "root",
    storage
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
    reducer: persistedReducer
})

export const persistor = persistStore(store)