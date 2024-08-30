import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getProfileByCustomerId = (customerId) => {
    return axios.get(`${baseURL}/api/profile/get/${customerId}`);
}

const getShippingAddressByCompanyCode = (companyCode) => {
    return axios.get(`${baseURL}/api/profile/shippingAddress/companyCode/${companyCode}`);
}

const saveOrUpdateShippingAddress = (customerId,body) => {
    return axios.post(`${baseURL}/api/profile/shippingAddress/saveOrUpdate?customerId=${customerId}`, body);
}

// //สำหรับgetข้อมูลCM_PROFILE
// const getCMProfileByCustomerId = (customerId) => {
//     return axios.get(`${baseURL}/api/profile/get/profile/${customerId}`);
// }

const ProfileService = {
    getProfileByCustomerId,
    getShippingAddressByCompanyCode,
    saveOrUpdateShippingAddress
    //getCMProfileByCustomerId,
}

export default ProfileService;