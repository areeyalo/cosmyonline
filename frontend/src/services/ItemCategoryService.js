import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getItemCategorylist = () => {
  return axios.get(`${baseURL}/api/category/list`);
};
const ItemCategoryService = {
  getItemCategorylist,
};

export default ItemCategoryService;
