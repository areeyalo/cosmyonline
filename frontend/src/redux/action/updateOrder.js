export const UPDATE_ORDER_COUNT = "UPDATE_ORDER_COUNT";



export const updateOrderCount = (orderCount) => ({
  type: UPDATE_ORDER_COUNT,
  payload: orderCount,
});