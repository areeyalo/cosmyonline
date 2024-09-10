import { UPDATE_ORDER_COUNT } from "../redux/action/updateOrder";

const initialState = {
    orderCount: 0,
}

const orderReducer = (state = initialState, action) => {
    switch (action.type) {
        case UPDATE_ORDER_COUNT:
          return {
            ...state,
            orderCount: action.payload,  // อัปเดตจำนวนออเดอร์ตาม payload ที่ถูกส่งมา
          };
        default:
          return state;
      }
};
    
export default orderReducer;