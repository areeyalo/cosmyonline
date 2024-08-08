export const UPDATE_CART_QUANTITY = "UPDATE_CART_QUANTITY";

export const updateCartQuantity = (quantity) => ({
  type: UPDATE_CART_QUANTITY,
  payload: quantity,
});