import {
  Box,
  Divider,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import ItemCategoryService from "../../services/ItemCategoryService";

//Main Constraint
const SideBarLayout = () => {
  const [category, setCategory] = React.useState("");

  //function
  const CallItemCategoryService = async () => {
    let result = await ItemCategoryService.getItemCategorylist();
    setCategory(
      result.map((res) => {
        return (
          <List component="nav" aria-label="category" sx={{ padding: "0" }}>
            <ListItemButton>
              <ListItemText
                primary={res.catName}
                sx={{ textAlign: "center" }}
              ></ListItemText>
            </ListItemButton>
          </List>
        );
      })
    );
  };

  //list category
  React.useEffect(async () => {
    CallItemCategoryService();
  }, []);

  return (
    <Grid item lg={2} mt={5} p={1}>
      <Typography variant="h6" color="primary.main" fontWeight={600} sx={{marginLeft:"1rem"}}>
        Category
      </Typography>

      {category}
    </Grid>
  );
};

export default SideBarLayout;
