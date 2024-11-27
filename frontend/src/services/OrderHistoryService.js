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

const findByCustomerId = async (pageNo, pageSize, search, custId, companyId, startDate, endDate ) => {
    const url = `${baseURL}/api/carts/orderHistory/${custId}/${companyId}`; // ตรวจสอบ companyId ด้วย
    console.log("API URL:", url);

    return await axios
        .get(url, {
            params: { pageNo, pageSize, sortBy: 'companyName', search, startDate, endDate},
            headers: headers,
        })
        .then((response) => {
            console.log("API Response:", response.data); // ตรวจสอบ Response
            return response.data;
        })
        .catch((error) => {
            console.error("API Error:", error.response || error.message); // Log Error Response
            return Promise.reject(error.response?.data || error.message);
        });
};

// const findByCustomerId = async (pageNo, pageSize, search, custId, companyId) => {
//     return await axios
//     .get(`${baseURL}/api/carts/orderHistory/${custId}/${companyId}`, { 
//       params: { pageNo, pageSize, sortBy: 'companyName', search}, 
//       headers: headers 
//     })
//     .then((response) => {
//       return response.data;
//     })
//     .catch((error) => {
//       console.log(error.response);
//       return Promise.reject(error.response.data);
//     });
// };
    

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



