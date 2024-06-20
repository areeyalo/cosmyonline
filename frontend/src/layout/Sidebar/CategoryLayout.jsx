import React, { useEffect, useState } from "react";
import ItemCategoryService from "../../services/ItemCategoryService";
import { Grid } from "@mui/material";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
const CategoryLayout = () => {
  const [data, setData] = useState([]);
  const dispatch = useDispatch();
  //const [loading, setLoading] = useState(true); // Add a loading state

  // Simulating fetching data from an API or setting data
  const fetchData = async () => {
    dispatch(showLoading());
    // Replace this with actual API call if needed
    
    await ItemCategoryService.getItemCategorylist().then((response) => {
        setData(response.data);
        console.log(response.data)
        dispatch(unLoading());
      }).catch((err) => {
        setData([]);
        console.log(err);
      });
   
  };

  useEffect(() => {
    fetchData();
  }, []); // Empty dependency array means this useEffect runs once on mount

  return (
    <div>
      {data.length > 0 ? (
        data.map((item, index) => (
          <div key={index}>
            <p>{item.catName}</p>
          </div>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default CategoryLayout;
