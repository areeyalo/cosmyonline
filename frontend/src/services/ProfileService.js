import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getProfileByCustomerId = (customerId) => {
    return axios.get(`${baseURL}/api/profile/get/${customerId}`);
}

const getLocationByCustomerId = (customerId) => {
    return axios.get(`${baseURL}/api/profile/location/customer/${customerId}`);
}

const saveOrUpdateLocation = (customerId,body) => {
    return axios.post(`${baseURL}/api/profile/location/saveOrUpdate?customerId=${customerId}`, body);
}

// //สำหรับgetข้อมูลCM_PROFILE
// const getCMProfileByCustomerId = (customerId) => {
//     return axios.get(`${baseURL}/api/profile/get/profile/${customerId}`);
// }

const ProfileService = {
    getProfileByCustomerId,
    getLocationByCustomerId,
    saveOrUpdateLocation,
    //getCMProfileByCustomerId,
}

export default ProfileService;