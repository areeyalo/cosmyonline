import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getProfileByCustomerId = (customerId) => {
    return axios.get(`${baseURL}/api/profile/get/${customerId}`);
}

const getShippingAddressByCompanyIdAndMainAddress = (companyId,mainAddress) => {
    return axios.get(`${baseURL}/api/profile/shippingAddress/companyId/${companyId}/mainAddress/${mainAddress}`);
}

const saveOrUpdateShippingAddress = (customerId,body) => {
    return axios.post(`${baseURL}/api/profile/shippingAddress/saveOrUpdate?customerId=${customerId}`, body);
}


const ProfileService = {
    getProfileByCustomerId,
    getShippingAddressByCompanyIdAndMainAddress,
    saveOrUpdateShippingAddress
  
}

export default ProfileService;