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

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  const [colors, setColors] = useState([]);
  const [selectedColor, setSelectedColor] = useState("");
  const [filePath, setFilePath] = useState("");
  const [imgDetail, setImgDetail] = useState([]);
  const dispatch = useDispatch();

  const [productCupsize, setProductCupsize] = useState([]);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    getProductDetail(productId);
    getProductColors(productId);
  }, [productId]);

  const getProductDetail = async (productId) => {
    dispatch(showLoading());
    await ProductService.getProductDetail(productId)
      .then((result) => {
        setProduct(result);
        dispatch(unLoading());

        let imageHeadImage = result.productImages.find(img => img.imageHead === 1);

        let filePath = imageHeadImage 
          ? imageHeadImage.filePath 
          : "../assets/images/products/noimage.jpg";

        setFilePath(filePath);
        const filteredImages = result.productImages.filter(
          (image) => image.imageHead === 0 
        );
        const sortedImages = filteredImages.sort((a, b) => a.imageId - b.imageId);
        setImgDetail(sortedImages);
      })
      .catch((err) => {
        dispatch(unLoading());
        console.log(err);
      });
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

  const handleColorSelect = async (colorCode) => {
    setSelectedColor(colorCode);

    const selectedImage = product.productImages.find(
      (image) => image.imageHead === 1
    );

    const newFilePath = selectedImage
      ? selectedImage.filePath
      : "../assets/images/products/noimage.jpg";
    setFilePath(newFilePath);

    const filteredImages = product.productImages.filter(
      (image) => image.imageHead === 0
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
        </Box>
        <Box p={2} display="flex" flexDirection="row" >
          <Grid container spacing={2} justifyContent="flex-start">
            {(colors ?? []).map((color, idx) => (
              <Grid item xs={4} sm={3} md={2} lg={1.33} key={idx}>
                <Box textAlign="center" position="relative">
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
                      boxShadow: "none",
                      borderRadius: "10px",
                      border: selectedColor === color.colorCode ? "2px solid #003F51" : "1px solid #A1A1A1",
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {selectedColor === color.colorCode && (
                      <CheckCircleIcon
                        sx={{
                          color: selectedColor === "BL" ? "#fff" : "#003F51",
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
              </Grid>
            ))}
          </Grid>
        </Box>
        <Box sx={{ borderBottom: "1px solid #68939F" }}>
          {/* <Typography color="primary.main" fontWeight={600}>
            {selectedColor === "" ? "CODE COLOR" : selectedColor}
          </Typography> */}
        </Box>
        {selectedColor && (
          <Box p={3}>
            <OrderSelect productId={productId} selectedColor={selectedColor} productCupsize={productCupsize} formData={formData}
              setFormData={setFormData} />
          </Box>
        )}
        {!selectedColor && colors.length > 0  &&(
          <Box p={3}>
            <Typography color="primary.main" fontWeight={600} sx={{ fontSize: "32px", mt: 3 }} align="center">
              Select Color
            </Typography>
          </Box>
        )}
         {(!colors || colors.length === 0) && (
          <Box p={3}>
            <Typography color="primary.main" fontWeight={600} sx={{ fontSize: "32px", mt: 3 }} align="center">
              No Colors!
            </Typography>
          </Box>
        )}
      </Grid>
    </Grid>
  );
};

export default ProductDetail;
