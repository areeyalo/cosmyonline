import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getProfileByCustId = (custId) => {
    return axios.get(`${baseURL}/api/profile/${custId}`);
}

const getLocationByCustId = (custId) => {
    return axios.get(`${baseURL}/api/profile/location/${custId}`);
}

const saveOrUpdateLocation = (body) => {
    return axios.post(`${baseURL}/api/profile/location/saveOrUpdate`, body);
}

const ProfileService = {
    getProfileByCustId,
    getLocationByCustId,
    saveOrUpdateLocation,
}

export default ProfileService;