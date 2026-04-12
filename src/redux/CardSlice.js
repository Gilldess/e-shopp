import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    cards: [],
    totalQuantity: 0,
    totalPrice: 0,
}

const CardSlice = createSlice({
    name: "cards",
    initialState,
    reducers: {
        addCard: (state, action) => {
            const newItem = action.payload;
            const existingItem = state.cards.find((item) => item.id === newItem.id);
            if (existingItem) {
                existingItem.quantity++;
                existingItem.price += newItem.price;
            } else {
                state.cards.push({ ...newItem, quantity: 1 });
            }
            state.totalPrice += newItem.price
            state.totalQuantity++
        },
        removeFormCart: (state, {payload}) => {
            const id = payload
            const findItem = state.cards.find((item)=> item.id === id)
            if (findItem) {
                state.totalPrice -= findItem.price
                state.totalQuantity -= findItem.quantity
                state.cards = state.cards.filter((item => item.id !== id))
            }
        },
        increaseQuantity: (state, {payload}) => {
            const id = payload
            const findItem = state.cards.find((item)=> item.id === id)
            if (findItem) {
                findItem.quantity++
                state.totalPrice += findItem.price
                state.totalQuantity++
            }
        },
        decreaseQuantity: (state, {payload}) => {
            const id = payload
            const findItem = state.cards.find((item)=> item.id === id)
            if (findItem.quantity === 0) return;
            if (findItem) {
                findItem.quantity--;
                state.totalQuantity--
                state.totalPrice -= findItem.price
            }
        }
    }
})

export const { addCard, removeFormCart, decreaseQuantity, increaseQuantity } = CardSlice.actions;
export default CardSlice.reducer