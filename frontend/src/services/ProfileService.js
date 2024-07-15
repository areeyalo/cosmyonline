import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getProfileByCustId = (custId)=>{
    return axios.get(`${baseURL}/api/profile/${custId}`);
}

const ProfileService = {
    getProfileByCustId,
 
}

export default ProfileService;