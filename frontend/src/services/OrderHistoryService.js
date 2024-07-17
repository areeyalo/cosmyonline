import axios from 'axios';
const baseURL = process.env.REACT_APP_BASE_URL;

const OrderHistoryService = {
    findByCustomerId: async (customerId) => {
        const response = await axios.get(`/api/orders/customer/${customerId}`);
        return response.data;
    }
};

export default OrderHistoryService;
