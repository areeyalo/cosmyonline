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

const ProfileService = {
    getProfileByCustomerId,
    getLocationByCustomerId,
    saveOrUpdateLocation,
}

export default ProfileService;