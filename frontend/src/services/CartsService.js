import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getCartsByCustomerId = (customerId)=>{
    return axios.get(`${baseURL}/api/carts/customer/${customerId}`);
}

//New Create Cart
const createCart = (customerId,body)=>{
    return axios.post(`${baseURL}/api/carts/create/carts/${customerId}`,
        body
    );
}

//New Items Cart
const createItemsCart = (customerId,productId,color,body)=>{
    return axios.post(`${baseURL}/api/carts/${customerId}/products/${productId}/color/${color}/items`,
        body
    );
}

//Update reqQty in cart
const updateReqQty = (customerId,productId,color,itemRequests)=>{
    return axios.put(`${baseURL}/api/carts/updateqty/${customerId}/products/${productId}/color/${color}/items`,
        itemRequests
    );
}

//Delete item in cart
const delItem = (customerId, productId, color, cup, size) => {
    return axios.delete(`${baseURL}/api/carts/removeItem/${customerId}/products/${productId}/color/${color}/items`, {
        params: {
            cup: cup,
            size: size
        }
    });
};

const updateCart = (customerId, orderNo) => {
    return axios.put(`${baseURL}/api/carts/updateCarts/${customerId}/orderNo/${orderNo}`);
}

const CartsSerivce = {
    getCartsByCustomerId,
    createCart,
    createItemsCart,
    updateReqQty,
    delItem,
    updateCart,
}

export default CartsSerivce;