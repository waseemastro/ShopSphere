// import { configureStore } from "@reduxjs/toolkit";
// import cartReducer from "../features/cart/cartSlice";
// import wishlistReducer from "../features/wishlist/wishlistSlice";

// const savedCart = localStorage.getItem("cartItems");

// const initialCart = savedCart ? JSON.parse(savedCart) : [];

// const savedWishlist = localStorage.getItem("wishlistItems");

// const initialWishlist = savedWishlist ? JSON.parse(savedWishlist) : [];

// export const store = configureStore({
//     reducer: {
//         cart: cartReducer,
//         wishlist: wishlistReducer
//     },
//     preloadedState: {
//         cart: {cartItems: initialCart},
//         wishlist: {wishlistItems: initialWishlist}
//     }
// });

// store.subscribe(() => {

//     const state = store.getState();

//     localStorage.setItem("cartItems", JSON.stringify(cartItems));


//     localStorage.setItem("wishlistItems", JSON.stringify(state.wishlist.wishlistItems)
//     );
// });









import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";
import wishlistReducer from "../features/wishlist/wishlistSlice";

// Load saved cart safely
const savedCart = localStorage.getItem("cartItems");
const initialCart = savedCart ? JSON.parse(savedCart) : [];

// Load saved wishlist safely
const savedWishlist = localStorage.getItem("wishlistItems");
const initialWishlist = savedWishlist
    ? JSON.parse(savedWishlist)
    : [];

// Configure Redux Store
export const store = configureStore({
    reducer: {
        cart: cartReducer,
        wishlist: wishlistReducer
    },

    preloadedState: {
        cart: {
            cartItems: initialCart
        },
        wishlist: {
            wishlistItems: initialWishlist
        }
    }
});

// Save Redux state to localStorage
store.subscribe(() => {
    const state = store.getState();

    localStorage.setItem(
        "cartItems",
        JSON.stringify(state.cart.cartItems)
    );

    localStorage.setItem(
        "wishlistItems",
        JSON.stringify(state.wishlist.wishlistItems)
    );
});