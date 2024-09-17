import axios from 'axios';
const baseURL = process.env.REACT_APP_BASE_URL;

const findByCustomerId = async (custId) => {
    const url = `${baseURL}/api/carts/orderHistory/${custId}`; 
    console.log("API URL:", url);  

    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Error fetching order history:", error);
        throw error;
    }
}

const OrderHistoryService = {
    findByCustomerId
};

export default OrderHistoryService;



