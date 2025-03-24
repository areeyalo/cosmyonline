import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getProductList = async (pageNo, pageSize, sortBy, keyword, productGroupId)=>{
    ///api/products/list?pageNo=0&pageSize=2&sortBy=productName
    return await axios.get(`${baseURL}/api/products/list?pageNo=${pageNo}&pageSize=${pageSize}&sortBy=${sortBy}&keyword=${keyword}&productTypeId=${productGroupId}`).then((response) => {
        return response.data;
      });
}

const getProductDetail = async(productId)=>{
    return await axios.get(`${baseURL}/api/products/${productId}`).then((response)=>{
        return response.data;
    })
}

const getProductCupsize = async(productId, colorCode)=>{
    return await axios.get(`${baseURL}/api/products/cupsize/${productId}/${colorCode}`).then((response)=>{
        return response.data;
    })
}

const getProductColors = async(productId)=>{
    return await axios.get(`${baseURL}/api/products/${productId}/colors`).then((response)=>{
        return response.data;
    })
}

const ProductService ={
    getProductList,
    getProductDetail,
    getProductCupsize,
    getProductColors,
}
export default ProductService;
