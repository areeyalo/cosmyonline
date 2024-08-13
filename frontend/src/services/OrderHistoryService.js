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


// import axios from 'axios';
// const baseURL = process.env.REACT_APP_BASE_URL;

// // const findByCustomerId = async (customerId) => {
// //     let datas = {
// //         customerId: customerId
// //     };
// //     const url = `${baseURL}/api/carts/customer/${customerId}`;
// //     console.log("API URL:", url);  // Log URL ที่ใช้งาน
// //     return await axios
// //         .get(url, datas)
// //         .then((response) => {
// //             return response.data;
// //         })
// // }

// const findByCustomerId = async (custId) => {
//     const url = `${baseURL}/api/carts/customer/${custId}`; // ใช้ URL ที่เปลี่ยนใหม่
//     console.log("API URL:", url);  // Log URL ที่ใช้งาน
//     return await axios
//         .get(url)
//         .then((response) => {
//             return response.data;
//         })
// }

// const OrderHistoryService = {
//     findByCustomerId
// };

// export default OrderHistoryService;



// // import axios from 'axios';

// // const OrderHistoryService = {
// //     findByCustomerId: async (customerId) => {
// //         const response = await axios.get(`/api/orders/customer/${customerId}`);
// //         return response.data;
// //     }
// // };

// // export default OrderHistoryService;





// // ใช้อันนี้
// import axios from 'axios';
// const baseURL = process.env.REACT_APP_BASE_URL;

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

// const OrderHistoryService = {
//     findByCustomerId
// };

// export default OrderHistoryService;

// // import axios from 'axios';
// // const baseURL = process.env.REACT_APP_BASE_URL;

// // const findByUsername = async (username) => {
// //     const url = `${baseURL}/api/carts/orderHistory/${username}`; 
// //     console.log("API URL:", url);  

// //     try {
// //         const response = await axios.get(url);
// //         return response.data;
// //     } catch (error) {
// //         console.error("Error fetching order history:", error);
// //         throw error;
// //     }
// // }

// // const OrderHistoryService = {
// //     findByUsername
// // };

// // export default OrderHistoryService;



