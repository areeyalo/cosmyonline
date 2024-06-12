import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;

const getItemCategorylist = async () => {
  return await axios.get(`${baseURL}/api/category/list`).then((response) => {
    return response.data;
  });
};
const ItemCategoryService = {
  getItemCategorylist,
};

export default ItemCategoryService;
