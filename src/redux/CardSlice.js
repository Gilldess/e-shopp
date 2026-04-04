import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cards: []
}

const CardSlice = createSlice({
    name: "cards",
    initialState,
    reducers: {}
})

export default CardSlice.reducer