import api from "./api";

const getItemCategorylist = () => {
  return api.get(`/api/category/list`);
};
const ItemCategoryService = {
  getItemCategorylist,
};

export default ItemCategoryService;
