import api from "./api";

const createOrder = (shipNo,body)=>{
    return api.post(`/api/order/create?shipNo=${shipNo}`,
        body
    );
}

const getOrderByOrderNo = (orderNo) => {
    return api.get(`/api/order/${orderNo}`);
}

const flagDelete = (orderNo,customerId) => {
    return api.put(`/api/order/update/${orderNo}/${customerId}`);
}

const getOrderShippingAddressByOrderNo = (orderNo) => {
    return api.get(`/api/order/shippingAddress/${orderNo}`);
}

const getOrderReorder = (orderNo) => {
    return api.get(`/api/order/reorder/${orderNo}`);
}

const updateStep = (orderNo, customerId) => {
    return api.post(`/api/order/update-step/${orderNo}/${customerId}`);
};

const OrderSerivce = {
    createOrder,
    getOrderByOrderNo,
    flagDelete,
    getOrderShippingAddressByOrderNo,
    getOrderReorder,
    updateStep
}

export default OrderSerivce;