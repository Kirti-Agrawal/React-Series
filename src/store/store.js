import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice"; // Import the auth slice reducer
import postSlice from './postSlice'
//create a store

const store = configureStore({
reducer: {
    auth : authSlice, // Add the auth slice reducer to the store
    post : postSlice
}
})

export  default store;