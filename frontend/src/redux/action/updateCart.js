export const UPDATE_CART_QUANTITY = "UPDATE_CART_QUANTITY";
export const UPDATE_CART_SEQNO = "UPDATE_CART_SEQNO";

export const updateCartQuantity = (quantity) => ({
  type: UPDATE_CART_QUANTITY,
  payload: quantity,
});

export const updateCartSeqNo = (seqNo) => ({
  type: UPDATE_CART_SEQNO,
  payload: seqNo,
});