import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const createOrder = (body)=>{
    return axios.post(`${baseURL}/api/order/create`,
        body
    );
}

const OrderSerivce = {
    createOrder,
 
}

export default OrderSerivce;