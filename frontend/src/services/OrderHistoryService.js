import axios from 'axios';
const baseURL = process.env.REACT_APP_BASE_URL;
const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
      "Origin, X-Requested-With, Content-Type, Accept",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS, PATCH, PUT, DELETE",
  };

const findByCustomerId = async (pageNo, pageSize, search, custId, companyId, startDate, endDate, filterId_group ) => {
    const url = `${baseURL}/api/carts/orderHistory/${custId}/${companyId}`; 
    return await axios
        .get(url, {
            params: { pageNo, pageSize, sortBy: 'orderDate,stepId_group', search, startDate, endDate, filterId_group},
            headers: headers,
        })
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("API Error:", error.response || error.message); 
            return Promise.reject(error.response?.data || error.message);
        });
};

const getOrderCount = async (custId) => {
    const url = `${baseURL}/api/carts/orderHistoryCount/${custId}`; 
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Error fetching order history count:", error);
        throw error;
    }
}

const getStepIdGroup = async () => {
    const url = `${baseURL}/api/carts/stepIdGroup`; 
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Error fetching stepIdGroup:", error);
        throw error;
    }
}

const OrderHistoryService = {
    findByCustomerId,
    getOrderCount,
    getStepIdGroup
};

export default OrderHistoryService;



