export const UPDATE_ORDER_COUNT = "UPDATE_ORDER_COUNT";

export const updateOrderCount = (orderCount) => {
    return {
      type: "UPDATE_ORDER_COUNT",
      payload: orderCount,
    };
  };