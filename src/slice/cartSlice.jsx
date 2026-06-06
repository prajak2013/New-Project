import { createSlice } from "@reduxjs/toolkit";

const storedCart = localStorage.getItem("cart");

const initialState = {
    items: storedCart ? JSON.parse(storedCart) : [],
};
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                state.quantity++;
            } else {
                state.items.push({
                    // id: action.payload.id,
                    // name: action.payload.name,
                    // category: action.payload.category,
                    // subcategory: action.payload.subcategory,
                    // price: action.payload.price,
                    ...action.payload, quantity: 1
                })

            }
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload.id)
        },
        increaseQty: (state, action) => {
            const cartItem = state.items.find(item => item.id === action.payload)
            if (cartItem)
                cartItem.quantity++
        },
        decreaseQty: (state, action) => {
            const cartItem = state.items.find(item => item.id === action.payload)
            if (cartItem) {
                if (cartItem.quantity === 1) {
                    // remove item completely
                    state.items = state.items.filter(
                        (item) => item.id !== action.payload
                    );
                } else {
                    cartItem.quantity -= 1;
                }
            }
        },
        clearCart: (state) => {
            state.items = [];
        }
    }
})
export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
//export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
// { removeFromCart: (state, action) => {
//   state.items = state.items.filter(i => i.id !== action.payload);
// },
// increaseQty: (state, action) => {
//   const item = state.items.find(i => i.id === action.payload);
//   if (item) item.quantity += 1;
// },
// decreaseQty: (state, action) => {
//   const item = state.items.find(i => i.id === action.payload);
//   if (item && item.quantity > 1) item.quantity -= 1;
// },
// clearCart: (state) => {
//   state.items = [];
// },}