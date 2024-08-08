import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getCarts = (username,companyCode)=>{
    return axios.get(`${baseURL}/api/carts/get?username=${username}&companyCode=${companyCode}`);
}

//New Create Cart
const createCart = (username,companyCode,body)=>{
    return axios.post(`${baseURL}/api/carts/create?username=${username}&companyCode=${companyCode}`,
        body
    );
}

//New Items Cart
const createItemsCart = (username,companyCode,productId,color,body)=>{
    return axios.post(`${baseURL}/api/carts/additem?username=${username}&companyCode=${companyCode}&productId=${productId}&color=${color}`,
        body
    );
}

//Update reqQty in cart
const updateReqQty = (username,companyCode,productId,color,itemRequests)=>{
    return axios.put(`${baseURL}/api/carts/updateqty?username=${username}&companyCode=${companyCode}&productId=${productId}&color=${color}`,
        itemRequests
    );
}

//Delete item in cart
const delItem = (username, companyCode, productId, color, cup, size) => {
    return axios.delete(`${baseURL}/api/carts/removeItem?username=${username}&companyCode=${companyCode}&productId=${productId}&color=${color}&cup=${cup}&size=${size}`);
};

const updateCart = (username, companyCode, orderNo) => {
    return axios.put(`${baseURL}/api/carts/updateCarts?username=${username}&companyCode=${companyCode}&orderNo=${orderNo}`);
}

const CartsService = {
    getCarts,
    createCart,
    createItemsCart,
    updateReqQty,
    delItem,
    updateCart,
}

export default CartsService;