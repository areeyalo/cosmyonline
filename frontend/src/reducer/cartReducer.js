import { UPDATE_CART_QUANTITY, UPDATE_CART_SEQNO } from "../redux/action/updateCart";

const initialState = {
  quantity: 0,
  seqNo: 0,
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case UPDATE_CART_QUANTITY:
      return {
        ...state,
        quantity: action.payload,
      };
    case UPDATE_CART_SEQNO:
      return {
        ...state,
        seqNo: action.payload,
      };
    default:
      return state;
  }
};

export default cartReducer;
