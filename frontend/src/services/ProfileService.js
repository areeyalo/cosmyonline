import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getProfile = (username,companyCode) => {
    return axios.get(`${baseURL}/api/profile/get?username=${username}&companyCode=${companyCode}`);
}

const getLocation = (username,companyCode) => {
    return axios.get(`${baseURL}/api/profile/location?username=${username}&companyCode=${companyCode}`);
}

const saveOrUpdateLocation = (username,companyCode,body) => {
    return axios.post(`${baseURL}/api/profile/location/saveOrUpdate?username=${username}&companyCode=${companyCode}`, body);
}

const ProfileService = {
    getProfile,
    getLocation,
    saveOrUpdateLocation,
}

export default ProfileService;