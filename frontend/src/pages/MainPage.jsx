import {
  Box,
  Button,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  Pagination,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState, useEffect, useCallback } from "react";
import { Card } from "reactstrap";
import SideBarLayout from "../layout/Sidebar/SideBarLayout";
import ProductService from "../services/ProductService";
import ItemCategoryService from "../services/ItemCategoryService";
import "../assets/css/main.css";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../redux/action/loadingAction";
import TokenService from "../services/TokenService";
import authendService from "../services/AuthenService";

const MainPage = () => {
  const dispatch = useDispatch();
  const accessToken = TokenService.getAccessToken();

  const [products, setProducts] = useState([]);
  const [productDetail, setProductDetail] = useState("");
  const [productGroup, setProductGroup] = useState(1);
  const [category, setCategory] = useState([]);
  const [pages, setPages] = useState(1);
  const [keyword, setKeyword] = useState("");

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  //list category
  const getCategoryList = async () => {
    dispatch(showLoading());
    await ItemCategoryService.getItemCategorylist()
      .then((response) => {
        setCategory(response.data);
        dispatch(unLoading());
      })
      .catch((err) => {
        dispatch(unLoading());
        console.log(err);
      });
  };

  const getProductList = async (
    pageNo,
    pageSize,
    sortBy,
    keyword,
    productGroupId
  ) => {
    dispatch(showLoading());
    await ProductService.getProductList(
      pageNo,
      pageSize,
      sortBy,
      keyword,
      productGroupId
    )
      .then((result) => {
        setProducts(result.productList);
        setPages(result.totalPage);
        ShowProductDetail(result.productList);
        dispatch(unLoading());
      })
      .catch((err) => {
        dispatch(unLoading());
        console.log(err);
      });
  };

  const roundVatTo00 = (price, vatRate = 1.07) => {
    const value = price * vatRate;
    return (Math.round(value)).toFixed(2);
  }

  const ShowProductDetail = (productList) => {
    setProductDetail(
      productList.map((res, index) => {
        let imageHeadImage = res.productImages.find(
          (img) => img.imageHead === 1
        );

        let filePath = imageHeadImage
          ? imageHeadImage.filePath
          : "../assets/images/products/noimage.jpg";

        //ดั้งเดิม
        // let price = `${res.currencyCode}${(
        //   res.material.retailSale * 1.07
        // ).toFixed(2)}`;
        
        let price = `${res.currencyCode}${roundVatTo00(res.material.retailSale)}`;

        let priceText = price;
        let pathLocation = `product/${res.productId}`;
        return (
          <Grid
            item
            style={{ display: "flex", flexDirection: "column" }}
            xs={12}
            sm={12}
            md={6}
            lg={3}
            p={2}
            key={res.productId}
          >
            <Card className="card-component">
              <CardActionArea
                href={pathLocation}
                target="_self"
                sx={{
                  backgroundColor: "#F1F1F1",
                  height: "100%",
                }}
              >
                <CardMedia
                  component="img"
                  image={filePath}
                  sx={{
                    objectFit: "scale-down",
                    maxHeight: "220px",
                    background: "white",
                  }}
                  className="image-media"
                ></CardMedia>
                <div
                  style={{
                    position: "relative",
                    color: "white",
                    marginTop: "-58px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    height: "69px",
                    background:
                      "transparent linear-gradient(180deg, #57575700 0%, #003F51 100%) 0% 0% no-repeat padding-box",
                    borderRadius: "0px 0px 15px 15px",
                  }}
                ></div>

                <CardContent lg={12} sx={{ minHeight: "100px" }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      gutterBottom
                      variant="h6"
                      component="div"
                      sx={{ color: "primary.main" }}
                    >
                      {res.productName}
                    </Typography>
                    <Chip
                      label={priceText}
                      size="small"
                      sx={{
                        alignItems: "right",
                        marginTop: "-50px",
                        color: "white",
                        marginRight: "-5px",
                        zIndex: 1,
                        font: "normal normal 400 18px / 28px Noto Sans Thai, Prompt",
                      }}
                      className="chip-price"
                    />
                  </Box>

                  <Typography variant="body2" color="primary.main">
                    {res.productDesc}
                  </Typography>
                </CardContent>
                <CardContent
                  lg={12}
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    flexGrow: "1",
                    backgroundColor: "#F1F1F1",
                    borderRadius: "20px",
                  }}
                >
                  <Button
                    variant="contained"
                    sx={{
                      paddingLeft: "1rem",
                      fontWeight: "400",
                      width: "120px",
                      lineHeight: "16px",
                      boxShadow: "none",
                    }}
                  >
                    Shop
                  </Button>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        );
      })
    );
  };
  useEffect(() => {
    //check session
    authendService.checkSession(accessToken);
    getCategoryList();
    getProductList(0, pageSize, "productName", keyword, productGroup);
  }, []);

  const handleClick = (catId) => {
    setProductGroup(catId);
    setKeyword("");
    getProductList(0, pageSize, "productName", "", catId);
  };

  const handlePageChange = (event, page) => {
    getProductList(page - 1, pageSize, "productName", keyword, productGroup);
    setCurrentPage(page);
  };

  const handleSearchChange = (e) => {
    setKeyword(e.target.value);
  };
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSearchClick(); // Trigger the same function as the button
    }
  };
  const handleSearchClick = () => {
    setCurrentPage(1);
    searchChange(keyword);
  };
  const searchChange = (keyword)=>{
    getProductList(0, pageSize, "productName", keyword, productGroup);
  }

  return (
    <Grid container lg={12} md={12} sm={12} xs={12} sx={{ minHeight: "73vh" }}>
      {/* <SideBarLayout productGroupId={productGroup} onItemClicked={handleItemClick} /> */}
      <Grid item lg={2} md={2} sm={3} xs={4} mt={5} p={1}>
        <Typography
          variant="h6"
          color="primary.main"
          fontWeight={600}
          sx={{ marginLeft: "1rem", paddingBottom: "1rem" }}
        >
          Category
        </Typography>

        {/* List of Category */}
        {category.length > 0 ? (
          category.map((obj) => (
            <List
              component="nav"
              aria-label="category"
              sx={{ padding: "0" }}
              className={obj.id === productGroup ? "categ-focus" : ""}
              key={obj.catId}
              onClick={() => handleClick(obj.id)}
            >
              <ListItemButton className="list-category">
                <ListItemText
                  primary={obj.catName}
                  sx={{ textAlign: "center" }}
                ></ListItemText>
              </ListItemButton>
            </List>
          ))
        ) : (
          <p>Loading...</p>
        )}
        {/* End: List of Category */}
        <Divider
          orientation="vertical"
          variant="middle"
          flexItem
          sx={{ borderColor: "#96b0b7" }}
        />
      </Grid>
      <Divider
        orientation="vertical"
        variant="middle"
        flexItem
        sx={{ borderColor: "#96b0b7", marginRight: "-3px" }}
      />

      <Grid item lg={10} md={10} sm={9} xs={8}>
        <Box p={5}>
          <Typography
            variant="h6"
            color="primary.main"
            sx={{ fontWeight: "600" }}
          >
            All Products
          </Typography>
          <Box
            sx={{
              justifyContent: "flex-end",
              alignContent: "right",
              display: "flex",
              alignItems: "center",
            }}
            mb={3}
            gap={2}
          >
            {/* Search Function */}
            <TextField
              id="search-item"
              label="Search"
              variant="outlined"
              value={keyword}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown} 
            />
            <Button
              variant="contained"
              color="primary"
              onClick={handleSearchClick}
            >
              Search
            </Button>
          </Box>
          <Box>
            {/* Pagination */}
            <Grid item lg={12} display="flex" sx={{ float: "right" }}>
              <Pagination
                count={pages}
                page={currentPage}
                color="primary"
                onChange={handlePageChange}
                sx={{ textTransform: "uppercase" }}
              />
            </Grid>
          </Box>

          {/* END: Pagination */}
          {/* Product Part */}
          <Grid
            container
            spacing={2}
            alignItems="stretch"
            mt={5}
            justify="space-between"
          >
            {products.length > 0 ? (
              productDetail
            ) : (
              <Typography variant="subtitle" color="primary.main">
                No Data Found.
              </Typography>
            )}
          </Grid>
          {/*End: Product Part */}
          {/* Pagination2 */}
          <Grid
            item
            lg={12}
            display="flex"
            sx={{ float: "right" }}
            mt={5}
            mb={5}
          >
            <Pagination
              count={pages}
              page={currentPage}
              color="primary"
              onChange={handlePageChange}
            />
          </Grid>
          {/* END: Pagination2 */}
        </Box>
      </Grid>
    </Grid>
  );
};

export default MainPage;
