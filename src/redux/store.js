import { configureStore } from "@reduxjs/toolkit"
import ProductReducer from "./ProductSlice"
import CardReducer from "./CardSlice"

const store =configureStore({
    reducer: {
        product: ProductReducer,
        card: CardReducer
    }
})

export default store;