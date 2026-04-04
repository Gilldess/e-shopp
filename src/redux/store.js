import { configureStore } from "@reduxjs/toolkit"
import ProductReducer from "./ProductSlice"
import CardReducer from "./Cardslice"

const store =configureStore({
    reducer: {
        product: ProductReducer,
        card: CardReducer
    }
})

export default store;