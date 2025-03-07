import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;


const createOrder = (shipNo,body)=>{
    return axios.post(`${baseURL}/api/order/create?shipNo=${shipNo}`,
        body
    );
}

const getOrderByOrderNo = (orderNo) => {
    return axios.get(`${baseURL}/api/order/${orderNo}`);
}

const flagDelete = (orderNo,customerId) => {
    return axios.put(`${baseURL}/api/order/update/${orderNo}/${customerId}`);
}

const getOrderShippingAddressByOrderNo = (orderNo) => {
    return axios.get(`${baseURL}/api/order/shippingAddress/${orderNo}`);
}

const OrderSerivce = {
    createOrder,
    getOrderByOrderNo,
    flagDelete,
    getOrderShippingAddressByOrderNo
}

export default OrderSerivce;