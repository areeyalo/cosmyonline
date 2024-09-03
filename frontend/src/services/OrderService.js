import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const createOrder = (shipNo,body)=>{
    return axios.post(`${baseURL}/api/order/create?shipNo=${shipNo}`,
        body
    );
}

const getOrderByOrderNo = (customerId, orderNo)=>{
        return axios.get(`${baseURL}/api/order/${orderNo}?customerId=${customerId}`);
    }

const flagDelete = (orderNo)=>{
    return axios.put(`${baseURL}/api/order/update/${orderNo}`);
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