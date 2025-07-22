import api from "./api";

const getProfileByCustomerId = (customerId) => {
    return api.get(`/api/profile/get/${customerId}`);
}

const getShippingAddressByCompanyIdAndMainAddress = (companyId,mainAddress) => {
    return api.get(`/api/profile/shippingAddress/companyId/${companyId}/mainAddress/${mainAddress}`);
}

const saveOrUpdateShippingAddress = (customerId,body) => {
    return api.post(`/api/profile/shippingAddress/saveOrUpdate?customerId=${customerId}`, body);
}

const getProgressData = (companyId)=>{
    return api.get(`/api/profile/discount/progress?companyId=${companyId}`);
}
const ProfileService = {
    getProfileByCustomerId,
    getShippingAddressByCompanyIdAndMainAddress,
    saveOrUpdateShippingAddress,
    getProgressData
  
}

export default ProfileService;