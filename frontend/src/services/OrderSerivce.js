import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const createOrder = (body)=>{
    return axios.post(`${baseURL}/api/order/create`,
        body
    );
}

const getOrderByOrderNo = (customerId, orderNo)=>{
        return axios.get(`${baseURL}/api/order/${orderNo}?customerId=${customerId}`);
    }

const OrderSerivce = {
    createOrder,
    getOrderByOrderNo
 
}

export default OrderSerivce;