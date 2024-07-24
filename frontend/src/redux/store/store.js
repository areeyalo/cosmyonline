import { configureStore } from "@reduxjs/toolkit";
import { loadingReducer } from "../../reducer/loadingReducer";
import { errorReducer } from "../../reducer/errorReducer";
import cartReducer from "../../reducer/cartReducer";

export default configureStore({
    reducer: {
      loading: loadingReducer,
      error: errorReducer,
      cart: cartReducer,
    },
  });