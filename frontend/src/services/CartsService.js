import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getCarts = (customerId)=>{
    return axios.get(`${baseURL}/api/carts/get?customerId=${customerId}`);
}

//New Create Cart
const createCart = (customerId,body)=>{
    return axios.post(`${baseURL}/api/carts/create?customerId=${customerId}`,
        body
    );
}

//New Items Cart
const createItemsCart = (customerId,productId,color,body)=>{
    return axios.post(`${baseURL}/api/carts/additem?customerId=${customerId}&productId=${productId}&color=${color}`,
        body
    );
}

//Update reqQty in cart
const updateReqQty = (customerId,productId,color,itemRequests)=>{
    return axios.put(`${baseURL}/api/carts/updateqty?customerId=${customerId}&productId=${productId}&color=${color}`,
        itemRequests
    );
}

//Delete item in cart
const delItem = (customerId, productId, color, cup, size) => {
    return axios.delete(`${baseURL}/api/carts/removeItem?customerId=${customerId}&productId=${productId}&color=${color}&cup=${cup}&size=${size}`);
};

const updateCart = (customerId, orderNo) => {
    return axios.put(`${baseURL}/api/carts/updateCarts?customerId=${customerId}&orderNo=${orderNo}`);
}

const reOrder = (customerId,body) => {
    return axios.post(`${baseURL}/api/carts/reorder?customerId=${customerId}`,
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