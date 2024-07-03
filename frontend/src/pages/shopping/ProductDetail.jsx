import {
  Box,
  Grid,
  Typography,
  CardMedia,
  Button,
  CardActionArea,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductService from "../../services/ProductService";
import { unLoading, showLoading } from "../../redux/action/loadingAction";
import { useDispatch } from "react-redux";
import OrderSelect from "../../components/OrderSelect/OrderSelect.jsx";

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState([]);
  const [colors, setColors] = useState([]);
  const [selectedColor, setSelectedColor] = useState("");
  const [filePath, setFilePath] = useState("");
  const [imgDetail, setImgDetail] = useState([]);

  const dispatch = useDispatch();

  const getProductDetail = async (productId) => {
    dispatch(showLoading());
    await ProductService.getProductDetail(productId)
      .then((result) => { 
        setProduct(result);
        setColors(result.productColors);
        dispatch(unLoading());

        let filePath =
          result.productImages.length > 0
            ? result.productImages[0].filePath
            : "../assets/images/products/noimage.jpg";

        setFilePath(filePath);
        let color = result.productImages[0].colorCode
        const filteredImages = result.productImages.filter(image => image.imageHead === 0 && image.colorCode === color);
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

  useEffect(() => {
    getProductDetail(productId);
    getProductColors(productId);
  }, []);

  const handleColorSelect = (colorCode) => {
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

  };

  // const colors = [
  //   { code: 'BE', name: 'BE' },
  //   { code: 'NN', name: 'NN' },
  //   { code: 'BL', name: 'BL' }
  // ]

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
                padding:"5px"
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
                  borderRadius:"20px",
                  border :"solid 1px #ccc"
                }}
              />
            </CardActionArea>
          ))}
        </Box>
      </Grid>
      <Grid item lg={6} mt={4}>
        <Box p={3}>
          <Typography sx={{ color: "primary.main", font: "bold 24px NotoSansThai" }}>
            {product.productName}
          </Typography>
          <Typography sx={{ color: "primary.main", font: "500 24px NotoSansThai" }}>
            {product.productDesc}
          </Typography>
          <Typography
            sx={{ color: "primary.main", font: "bold 16px NotoSansThai", mt: 3 }}
          >
            Color
          </Typography>
        </Box>
        <Box p={2} display="flex" flexDirection="row" alignItems="center">
          {colors.map((color) => (
            <Box key={color.colorCode} textAlign="center" mx={1}>
              <Button
                variant="contained"
                onClick={() => handleColorSelect(color.colorCode)}
                sx={{
                  width: 50,
                  height: 50,
                  backgroundColor: color.hexColorCode,
                  color: '#fff',
                  '&:hover': {
                    backgroundColor: color.hexColorCode,
                  },
                  flexGrow: 3,
                  boxShadow: "none",
                  borderRadius: "10px",
                  border: "1px solid #A1A1A1;",
                }}
              />
              <Typography sx={{ mt: 1, color: '#003F51', font: 'bold 14px NotoSansThai' }}>
                {color.colorCode}
              </Typography>
            </Box>
          ))}
        </Box>
        <Box p={3} sx={{ borderBottom: "1px solid #68939F" }}>
          <Typography sx={{ color: "#003F51", font: "600 16px NotoSansThai" }}>
            {selectedColor == "" ? "CODE COLOR" : selectedColor}
          </Typography>
        </Box>
        <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', p: 3 }}>Order</Typography>
        {!selectedColor && (
          <Box mt={7} align="center">
            <Typography
              sx={{ color: "#003F51", font: "bold 38px NotoSansThai" }}
            >
              Select Color
            </Typography>
          </Box>
        )}
        {/* {selectedColor && ( */}
          <Box p={3}>
            <OrderSelect
              productId={productId}
              selectedColor={selectedColor}
            />
          </Box>
        {/* )} */}
      </Grid>
      <Grid item lg={1} mt={4}></Grid>
      <Grid item lg={1} mt={4}></Grid>
      <Grid item lg={10} mt={4}>
        <Box p={3} sx={{ borderTop: "1px solid #68939F" }}>
          <Typography sx={{ color: "#003F51", font: "bold 20px NotoSansThai" }}>
            Product Description
          </Typography>
        </Box>
      </Grid>
      <Grid item lg={1} mt={4}></Grid>
    </Grid>
  );
};

export default ProductDetail;
