import {
  Box,
  Button,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Card } from "reactstrap";
import { useParams } from "react-router-dom";
import ProductService from "../../services/ProductService";
import { showLoading, unLoading } from "../../redux/action/loadingAction.js";
import { useDispatch } from "react-redux";
import OrderSelect from "../../components/OrderSelect/OrderSelect.jsx";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Swal from "sweetalert2";
const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  const [products, setProducts] = useState([]);
  const [colors, setColors] = useState([]);
  const [selectedColor, setSelectedColor] = useState("");
  const [filePath, setFilePath] = useState("");
  const [imgDetail, setImgDetail] = useState([]);
  const dispatch = useDispatch();

  const [productGroup, setProductGroup] = useState();
  const [pages, setPages] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [productCupsize, setProductCupsize] = useState([]);
  const [formData, setFormData] = useState({});

  const checkIfFormIsValid = () => {
    const hasOnlyEmptyValues = Object.values(formData).every(value => value === '');
  
    if (hasOnlyEmptyValues) {
      return true;
    }
  
    const hasInvalidValues = productCupsize.some(row => {
      const value = formData[row.cupSizeId];
      return !(value !== undefined && value !== null && value > 0);
    });
  
    return !hasInvalidValues;
  };

  console.log('productCupsize:', productCupsize);
  console.log('formData:', formData);
  console.log('isFormValid:', checkIfFormIsValid());

  useEffect(() => {
    getProductDetail(productId);
  }, [productId], []);

  useEffect(() => {
    getProductList(0, pageSize, "productName", productGroup);
  }, [pageSize, productGroup]);

  const getProductDetail = async (productId) => {
    dispatch(showLoading());
    await ProductService.getProductDetail(productId)
      .then((result) => {
        setProduct(result);
        setProductGroup(result.productTypeId);
        setColors(result.productColors);
        dispatch(unLoading());

        let filePath =
          result.productImages.length > 0
            ? result.productImages[0].filePath
            : "../assets/images/products/noimage.jpg";

        setFilePath(filePath);
        let color = result.productImages[0].colorCode;
        const filteredImages = result.productImages.filter(
          (image) => image.imageHead === 0 && image.colorCode === color
        );
        const sortedImages = filteredImages.sort((a, b) => a.imageId - b.imageId);
        setImgDetail(sortedImages);
      })
      .catch((err) => {
        dispatch(unLoading());
        console.log(err);
      });
  };

  const getProductList = async (pageNo, pageSize, sortBy, productGroup) => {
    dispatch(showLoading());
    try {
      const result = await ProductService.getProductList(
        pageNo,
        pageSize,
        sortBy,
        productGroup
      );
      setProducts(result.productList);
      setPages(result.totalPage);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(unLoading());
    }
  };

  const getProductColors = async (productId) => {
    dispatch(showLoading());
    await ProductService.getProductColors(productId)
      .then((result) => {
        setColors(result);
        dispatch(unLoading());
      })
      .catch((err) => {
        dispatch(unLoading());
        console.log(err);
      });
  };

  useEffect(() => {
    getProductColors(productId);
  }, []);

  const handleColorSelect = async (colorCode) => {
    const isFormValid = checkIfFormIsValid();
    console.log(isFormValid)
    if (!isFormValid) {
      Swal.fire({
        icon: 'warning',
        title: 'Please enter the quantity',
        text: 'Please enter the quantity and add the item to the cart',
        confirmButtonText: 'OK'
      });
      return;
    }

    setSelectedColor(colorCode);

    const selectedImage = product.productImages.find(
      (image) => image.colorCode === colorCode && image.imageHead === 1
    );

    const newFilePath = selectedImage
      ? selectedImage.filePath
      : "../assets/images/products/noimage.jpg";
    setFilePath(newFilePath);

    const filteredImages = product.productImages.filter(
      (image) => image.colorCode === colorCode && image.imageHead === 0
    );

    const sortedImages = filteredImages.sort((a, b) => a.imageId - b.imageId);
    setImgDetail(sortedImages);
    dispatch(showLoading());
    try {
      const result = await ProductService.getProductCupsize(productId, colorCode);
      setProductCupsize(result.cupSize);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(unLoading());
    }
  };



  const handleImageClick = (filePath) => {
    setFilePath(filePath);
  };

  return (
    <Grid container lg={12} sx={{ minHeight: "100vh" }}>
      <Grid item lg={1} mt={4}></Grid>
      <Grid item lg={4} mt={4}>
        <Box sx={{ my: 4, ml: 5, display: "flex", justifyContent: "center" }}>
          <CardMedia
            component="img"
            image={filePath}
            sx={{
              objectFit: "scale-down",
              maxHeight: "320px",
            }}
            className="image-media"
          ></CardMedia>
        </Box>
        <Box p={2} display="flex" flexDirection="row" alignItems="center">
          {imgDetail.map((color) => (
            <CardActionArea
              key={color.imageId}
              onClick={() => handleImageClick(color.filePath)}
              sx={{
                padding: "5px",
              }}
            >
              <CardMedia
                component="img"
                image={color.filePath}
                alt={color.fileName}
                sx={{
                  objectFit: "scale-down",
                  maxHeight: "100px",
                  width: "100%",
                  borderRadius: "20px",
                  border: "solid 1px #ccc",
                }}
              />
            </CardActionArea>
          ))}
        </Box>
      </Grid>
      <Grid item lg={6} mt={4}>
        <Box p={3}>
          <Typography color="primary.main" fontWeight={600} sx={{ fontSize: "24px" }}>
            {product.productName}
          </Typography>
          <Typography color="primary.main" sx={{ fontSize: "24px" }}>
            {product.productDesc}
          </Typography>
          <Typography
            color="primary.main" fontWeight={600}
            sx={{ fontSize: "18px", mt: 3 }}
          >
            Color
          </Typography>
        </Box>
        <Box p={2} display="flex" flexDirection="row" alignItems="center">
          {colors.map((color) => (
            <Box key={color.colorCode} textAlign="center" mx={1} position="relative">
              <Button
                variant="contained"
                onClick={() => handleColorSelect(color.colorCode)}
                sx={{
                  width: 50,
                  height: 50,
                  backgroundColor: color.hexColorCode,
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: color.hexColorCode,
                  },
                  flexGrow: 3,
                  boxShadow: "none",
                  borderRadius: "10px",
                  border: selectedColor === color.colorCode ? "2px solid #003F51" : "1px solid #A1A1A1",
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                {selectedColor === color.colorCode && (
                  <CheckCircleIcon
                    sx={{
                      color: selectedColor === 'BL' ? "#fff" : "#003F51",
                      fontSize: 20,
                      position: "absolute",
                      bottom: 2,
                      right: 2,
                    }}
                  />
                )}
              </Button>
              <Typography color="primary.main" fontWeight={600} sx={{ mt: 1 }}>
                {color.colorCode}
              </Typography>
            </Box>
          ))}
        </Box>
        <Box p={3} sx={{ borderBottom: "1px solid #68939F" }}>
          <Typography color="primary.main" fontWeight={600}>
            {selectedColor === "" ? "CODE COLOR" : selectedColor}
          </Typography>
        </Box>
        <Typography color="primary.main" fontWeight={600} sx={{ fontSize: "24px", p: 3 }}>
          Order
        </Typography>
        {selectedColor && (
          <Box p={3}>
            <OrderSelect productId={productId} selectedColor={selectedColor} productCupsize={productCupsize} checkIfFormIsValid={checkIfFormIsValid} formData={formData}
              setFormData={setFormData} />
          </Box>
        )}
        {!selectedColor && (
          <Box p={3}>
            <Typography color="primary.main" fontWeight={600} sx={{ fontSize: "32px", mt: 3 }} align="center">
              Select Color
            </Typography>
          </Box>
        )}
      </Grid>
      <Grid item lg={1} mt={4}></Grid>
      <Grid item lg={1} mt={4}></Grid>
      <Grid item lg={10} mt={4}>
        <Box p={3} sx={{ borderTop: "1px solid #68939F" }}>
          <Grid container spacing={2}>
            <Box
              item
              lg={12}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 5,
              }}
            >
              <Typography sx={{ color: "#003F51", font: "bold 20px NotoSansThai", marginTop: "50px" }}>
                You may also like
              </Typography>
            </Box>
            <Grid
              container
              spacing={2}
              alignItems="stretch"
              mt={1} 
              justify="space-between"
            >
              {products.length > 0 ? (
                products.slice(0, 4).map((res) => {
                  let filePath =
                    res.productImages.length > 0
                      ? res.productImages[0].filePath
                      : "../assets/images/products/noimage.jpg";   
                  let minPrice = `${res.currencyCode}${res.minPrice}`;
                  let maxPrice =
                    res.minPrice === res.maxPrice ? "" : ` - ${res.currencyCode}${res.maxPrice}`;
                  let priceText = minPrice + maxPrice;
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
                      <Box sx={{ marginBottom: "70px" }}></Box>
                    </Grid>
                  );
                })
              ) : (
                <Typography variant="subtitle" color="primary.main">
                  No Data
                </Typography>
              )}
            </Grid>
          </Grid>
        </Box>
      </Grid>
      <Grid item lg={1} mt={4}></Grid>
    </Grid>
  );
};

export default ProductDetail;
