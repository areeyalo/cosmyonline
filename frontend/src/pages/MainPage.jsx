import {
  Box,
  Breadcrumbs,
  Container,
  Divider,
  Grid,
  Typography,
} from "@mui/material";
import React from "react";
import { Card } from "reactstrap";
import SideBarLayout from "../layout/Sidebar/SideBarLayout";

const MainPage = () => {
  return (
    <Grid container lg={12} sx={{minHeight:"100vh"}}>
      <SideBarLayout />
      <Divider orientation="vertical" variant="middle" flexItem sx={{borderColor:"rgb(0 63 81)"}} />
      <Grid item lg={8}>
        <Box p={5}>
        <Typography>All Product</Typography>
        </Box>
       
      </Grid>
    </Grid>
  );
};

export default MainPage;
