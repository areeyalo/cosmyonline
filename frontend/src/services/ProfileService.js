import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getProfileByCustomerId = (customerId) => {
    return axios.get(`${baseURL}/api/profile/get/${customerId}`);
}

const getShippingAddressByCompanyCodeAndFlag = (companyCode,flag) => {
    return axios.get(`${baseURL}/api/profile/shippingAddress/companyCode/${companyCode}/flag/${flag}`);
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
    getShippingAddressByCompanyCodeAndFlag,
    saveOrUpdateShippingAddress
    //getCMProfileByCustomerId,
}

export default ProfileService;