import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "Origin, X-Requested-With, Content-Type, Accept",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS, PATCH, PUT",
};


const createOrder = (shipNo,body)=>{
    return axios.post(`${baseURL}/api/order/create?shipNo=${shipNo}`,
        body
    );
}

const getOrderByOrderNo = (customerId, orderNo) => {
    return axios.get(`${baseURL}/api/order/${orderNo}?customerId=${customerId}`);
}

const flagDelete = (orderNo) => {
    return axios.put(`${baseURL}/api/order/update/${orderNo}`);
}

const getAllOrderCount = async () => {
    let result = await axios.get(`${baseURL}/api/order/orders/all`, { headers: headers }); // เรียก API เพื่อดึงจำนวนออเดอร์ทั้งหมด
    console.log("call order count");
    console.log(result);
    return result;
}
// const getOrderHistory = (customerId, companyCode)=>{
//     return axios.get(`${baseURL}/api/orders/${customerId}` , {
//         params: { companyCode }  // ส่ง companyCode เป็น query parameter
//     });
// }

const getAllOrder = () => {
    return axios.get(`${baseURL}/api/order/All`, { headers: headers });
}
const getOrderShippingAddressByOrderNo = (orderNo) => {
    return axios.get(`${baseURL}/api/order/shippingAddress/${orderNo}`);
}

const OrderSerivce = {
    createOrder,
    getOrderByOrderNo,
    flagDelete,
    //getOrderHistory
    getAllOrderCount,
    getAllOrder,
    getOrderShippingAddressByOrderNo
}

export default OrderSerivce;