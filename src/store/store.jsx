import { configureStore } from '@reduxjs/toolkit';
import userReducer from '../slice/userSlice';
import cartReducer from '../slice/cartSlice';

export const store = configureStore({
    reducer: {
        auth: userReducer,
        cart: cartReducer
    }
});

store.subscribe(() => {
    localStorage.setItem(
        "cart",
        JSON.stringify(store.getState().cart.items)
    );
});