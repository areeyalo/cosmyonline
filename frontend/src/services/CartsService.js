import api from "./api";

const getCarts = (customerId)=>{
    return api.get(`/api/carts/get?customerId=${customerId}`);
}

//New Create Cart
const createCart = (customerId,body)=>{
    return api.post(`/api/carts/create?customerId=${customerId}`,
        body
    );
}

//New Items Cart
const createItemsCart = (customerId,productId,color,body)=>{
    return api.post(`/api/carts/additem?customerId=${customerId}&productId=${productId}&color=${color}`,
        body
    );
}

//Update reqQty in cart
const updateReqQty = (customerId,itemRequests)=>{
    return api.put(`/api/carts/updateqty?customerId=${customerId}`,
        itemRequests
    );
}

//Delete item in cart
const delItem = (customerId, productId, color, cup, size) => {
    return api.delete(`/api/carts/removeItem?customerId=${customerId}&productId=${productId}&color=${color}&cup=${cup}&size=${size}`);
};

const updateCart = (customerId, orderNo) => {
    return api.put(`/api/carts/updateCarts?customerId=${customerId}&orderNo=${orderNo}`);
}

const reOrder = (customerId,body) => {
    return api.post(`/api/carts/reorder?customerId=${customerId}`,
        body
    );
}

const CartsService = {
    getCarts,
    createCart,
    createItemsCart,
    updateReqQty,
    delItem,
    updateCart,
    reOrder
}

export default CartsService;