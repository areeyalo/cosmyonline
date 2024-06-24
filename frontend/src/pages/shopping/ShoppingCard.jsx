import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import { useParams } from "react-router-dom";

const ShoppingCard = () => {
  const { productId } = useParams();
  return(
    <Grid lg={12}>
        <Box>
        <Typography>Shopping Card Page Product Id : {productId} </Typography>
        </Box>
    </Grid>
    
  )
};

export default ShoppingCard;
