import { configureStore } from "@reduxjs/toolkit";
import sevaReducer from "./slices/sevaSlice";
import cartReducer from "./slices/cartSlice";
import userReducer from "./slices/userSlice";
import addressReducer from "./slices/addressSlice";

const store = configureStore({
  reducer: {
    sevas: sevaReducer,
    cart: cartReducer,
    user: userReducer,
    address: addressReducer,
  },
});

export default store;