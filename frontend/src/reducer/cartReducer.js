import { UPDATE_CART_QUANTITY } from "../redux/action/updateCartQuantity";

const initialState = {
  quantity: 0,
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_CART_QUANTITY:
      return {
        ...state,
        quantity: action.payload,
      };
    default:
      return state;
  }
};

export default cartReducer;
