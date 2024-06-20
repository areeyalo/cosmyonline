import {
  Divider,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import React, { useCallback, useEffect, useReducer, useState } from "react";
import ItemCategoryService from "../../services/ItemCategoryService";
import "../../assets/css/sidebar.css";

const reducer = (state, action) => {
  switch (action.type) {
    case "FOCUS_CATEGORY":
      if (state.groupId === action.groupId) {
        return { ...state, groupId: action.groupId };
      } else {
        return state;
      }
    default:
      return state;
  }
};

//Main Constraint
const SideBarLayout = ({ productGroupId }) => {
  const [category, setCategory] = useState("");
  const [state, dispatch] = useReducer(reducer, {
    groupId: productGroupId,
  });

  // declare the async data fetching function
  const CallItemCategoryService = useCallback(async (groupId) => {
    let result = await ItemCategoryService.getItemCategorylist();
    console.log(result);
    setCategory(
      result.map((res) => {
        let catId = res.id;
        return (
          <List
            component="nav"
            aria-label="category"
            sx={{ padding: "0" }}
            className={catId === groupId ? "categ-focus" : ""}
            key={catId}
           
          >
            <ListItemButton className="list-category">
              <ListItemText
                primary={res.catName}
                sx={{ textAlign: "center" }}
              ></ListItemText>
            </ListItemButton>
          </List>
        );
      })
    );
  }, []);


  //list category
  useEffect(() => {
    //set category
    CallItemCategoryService(state.groupId);
  }, []);

  return (
    <Grid item lg={2} md={2} sm={3} xs={4} mt={5} p={1}>
      <Typography
        variant="h6"
        color="primary.main"
        fontWeight={600}
        sx={{ marginLeft: "1rem", paddingBottom: "1rem" }}
      >
        Category
      </Typography>

      {category}

      <Divider
        orientation="vertical"
        variant="middle"
        flexItem
        sx={{ borderColor: "#96b0b7" }}
      />
    </Grid>
  );
};

export default SideBarLayout;
