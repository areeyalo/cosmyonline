import { Box, Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductService from "../../services/ProductService";
import { unLoading, showLoading } from "../../redux/action/loadingAction";
import { useDispatch } from "react-redux";
const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const dispatch = useDispatch();

  const getProductDetail = async (productId) => {
    dispatch(showLoading());
    await ProductService.getProductDetail(productId)
      .then((result) => {
        console.log(result);
        setProduct(result);
        dispatch(unLoading());
      })
      .catch((err) => {
        dispatch(unLoading());
        console.log(err);
      });
  };
  useEffect(() => {
    getProductDetail(productId);
  }, []);
  return (
    <Grid container>
      <Grid item> <Box>
        <Typography>Product Id : {productId}</Typography>
        
      </Box>
      </Grid>
      <Grid item>
        <Typography variant="h6">{product == null ? "": product.productName}</Typography>
        <Typography variant="h6">{product == null ? "" : product.productDesc}</Typography>
      </Grid>
     
    </Grid>
  );
};

export default ProductDetail;
