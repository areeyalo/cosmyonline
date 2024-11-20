import axios from 'axios';
const baseURL = process.env.REACT_APP_BASE_URL;
const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
      "Origin, X-Requested-With, Content-Type, Accept",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS, PATCH, PUT, DELETE",
  };

// const findByCustomerId = async (custId) => {
//     const url = `${baseURL}/api/carts/orderHistory/${custId}`; 
//     console.log("API URL:", url);  

//     try {
//         const response = await axios.get(url);
//         return response.data;
//     } catch (error) {
//         console.error("Error fetching order history:", error);
//         throw error;
//     }
// }

const findByCustomerId = async (pageNo, pageSize, search, custId) => {
    return await axios
    .get(`${baseURL}/api/arts/orderHistory/${custId}`, { 
      params: { pageNo, pageSize, sortBy: 'companyId', search}, 
      headers: headers 
    })
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      console.log(error.response);
      return Promise.reject(error.response.data);
    });
};
    

const getOrderCount = async (custId) => {
    const url = `${baseURL}/api/carts/orderHistoryCount/${custId}`; 
    console.log("API URL:", url);  

    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Error fetching order history count:", error);
        throw error;
    }
}

const OrderHistoryService = {
    findByCustomerId,
    getOrderCount
};

export default OrderHistoryService;



