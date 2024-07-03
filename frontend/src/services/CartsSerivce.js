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


const CartsSerivce = {
    getCartsByCustomerId,
    createCart,
    createItemsCart,
}

export default CartsSerivce;