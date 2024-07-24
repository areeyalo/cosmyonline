import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const createOrder = (body)=>{
    return axios.post(`${baseURL}/api/order/create`,
        body
    );
}

const getOrderByOrderNoAndCustId = (custId, orderNo)=>{
        return axios.get(`${baseURL}/api/order/${orderNo}?custId=${custId}`);
    }

const OrderSerivce = {
    createOrder,
    getOrderByOrderNoAndCustId
 
}

export default OrderSerivce;