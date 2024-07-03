//สิ่งที่ต้องทำต่อคือกรุ๊ป พอกดกรุ๊ปอื่นก็ต้องแนะนำกรุ๊ปนั้นๆ
import {
  Box,
  Button,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  Pagination,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { Card } from "reactstrap";
import { useParams } from "react-router-dom";
import ProductService from "../../services/ProductService";
import ItemCategoryService from "../../services/ItemCategoryService"; 
import { unLoading, showLoading } from "../../redux/action/loadingAction";
import { useDispatch } from "react-redux";
import imgTest from "../../assets/images/product/WB7951.jpg";
import OrderSelect from "../../components/OrderSelect/OrderSelect.jsx";

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  const [products, setProducts] = useState([]);
  const [colors, setColors] = useState([]);
  const [selectedColor, setSelectedColor] = useState("");
  const [filePath, setFilePath] = useState("");
  const [imgDetail, setImgDetail] = useState([]);
  const dispatch = useDispatch();

  const [productGroup, setProductGroup] = useState(1);
  const [category, setCategory] = useState([]);
  const [pages, setPages] = useState(1);

  const [pageSize, setPageSize] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

  const getCategoryList = async () => {
    dispatch(showLoading());
    try {
      const response = await ItemCategoryService.getItemCategorylist();
      setCategory(response.data);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(unLoading());
    }
  };

  const getProductList = async (pageNo, pageSize, sortBy, productGroupId) => {
    dispatch(showLoading());
    try {
      const result = await ProductService.getProductList(
        pageNo,
        pageSize,
        sortBy,
        productGroupId
      );
      setProducts(result.productList);
      setPages(result.totalPage);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(unLoading());
    }
  };

  useEffect(() => {
    getCategoryList();
    //get product detail
    getProductDetail(productId);
    getProductType(productId);
    getProductList(0, pageSize, "productName", productGroup);
  }, [productId], []);

  const handleClick = (catId) => {
    setProductGroup(catId);
    getProductList(0, pageSize, "productName", catId);
  };

  const getProductType = async (productId) => {
    dispatch(showLoading());
    try {
      const result = await ProductService.getProductDetail(productId);
      setProductGroup(result.productGroup);
    }catch (err) {
      console.log(err);
    } finally {
      dispatch(unLoading());
    }
  };

  

  const getProductDetail = async (productId) => {
    dispatch(showLoading());
    try {
      const result = await ProductService.getProductDetail(productId);
      setProduct(result);
      setColors(result.productColors);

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
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(unLoading());
    }
  };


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
                  width: 60,
                  height: 60,
                  backgroundColor: color.hexColorCode,
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: color.hexColorCode,
                  },
                  flexGrow: 3,
                  boxShadow: "none",
                  borderRadius: "10px",
                  border: "1px solid #A1A1A1;",
                }}
              />
              <Typography
                sx={{ mt: 1, color: "#003F51", font: "bold 14px NotoSansThai" }}
              >
                {color.colorCode}
              </Typography>
            </Box>
          ))}
        </Box>
        <Box p={3} sx={{ borderBottom: "1px solid #68939F" }}>
          <Typography sx={{ color: "#003F51", font: "600 16px NotoSansThai" }}>
            {selectedColor === "" ? "CODE COLOR" : selectedColor}
          </Typography>
        </Box>
        <Typography
          sx={{ color: "#003F51", font: "bold 20px NotoSansThai", p: 3 }}
        >
          Order
        </Typography>
        {selectedColor === "" && (
          <Box mt={7} align="center">
            <Typography
              sx={{ color: "#003F51", font: "bold 38px NotoSansThai" }}
            >
              Select Color
            </Typography>
          </Box>
        )}
        {selectedColor !== "" && (
          <Box p={3}>
            <OrderSelect productId={productId} />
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
              <Typography
                sx={{ color: "#003F51", font: "bold 20px NotoSansThai", marginTop: "50px"  }}
              >
                You may also like
              </Typography>
              
            </Box>
            <Grid
              container
              spacing={2}
              alignItems="stretch"
              mt={1}                      //ปรับระยะห่างระหว่าง card กับข้อความ you may also like
              justify="space-between"
            >
              {products.length > 0 ? (
                products.map((res) => {
                  let filePath =
                    res.productImages.length > 0
                      ? res.productImages[0].filePath
                      : "./assets/images/products/noimage.jpg";
                  let minPrice = `${res.currencyCode}${res.minPrice}`;
                  let maxPrice =
                    res.minPrice === res.maxPrice
                      ? ""
                      : ` - ${res.currencyCode}${res.maxPrice}`;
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

                            <Typography
                              variant="body2"
                              color="primary.main"
                            >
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
                      <Box sx={{ marginBottom: "70px"}}></Box>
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



// สำรองไว้ก่อน อันนี้มีปุ่มหน้า
// import {
//   Box,
//   Button,
//   CardActionArea,
//   CardContent,
//   CardMedia,
//   Chip,
//   Grid,
//   Pagination,
//   Typography,
// } from "@mui/material";
// import React, { useEffect, useState } from "react";
// import { Card } from "reactstrap";
// import { useParams } from "react-router-dom";
// import ProductService from "../../services/ProductService";
// import ItemCategoryService from "../../services/ItemCategoryService"; 
// import { unLoading, showLoading } from "../../redux/action/loadingAction";
// import { useDispatch } from "react-redux";
// import imgTest from "../../assets/images/product/WB7951.jpg";
// import OrderSelect from "../../components/OrderSelect/OrderSelect.jsx";

// const ProductDetail = () => {
//   const { productId } = useParams();
//   const [product, setProduct] = useState({});
//   const [products, setProducts] = useState([]);
//   const [colors, setColors] = useState([]);
//   const [selectedColor, setSelectedColor] = useState("");
//   const [filePath, setFilePath] = useState("");
//   const [imgDetail, setImgDetail] = useState([]);
//   const dispatch = useDispatch();

//   const [productGroup, setProductGroup] = useState(1);
//   const [category, setCategory] = useState([]);
//   const [pages, setPages] = useState(1);

//   const [pageSize, setPageSize] = useState(20);
//   const [currentPage, setCurrentPage] = useState(1);

//   const getCategoryList = async () => {
//     dispatch(showLoading());
//     try {
//       const response = await ItemCategoryService.getItemCategorylist();
//       setCategory(response.data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       dispatch(unLoading());
//     }
//   };

//   const getProductList = async (pageNo, pageSize, sortBy, productGroupId) => {
//     dispatch(showLoading());
//     try {
//       const result = await ProductService.getProductList(
//         pageNo,
//         pageSize,
//         sortBy,
//         productGroupId
//       );
//       setProducts(result.productList);
//       setPages(result.totalPage);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       dispatch(unLoading());
//     }
//   };

//   useEffect(() => {
//     getCategoryList();
//     getProductList(0, pageSize, "productName", productGroup);
//   }, []);

//   const handleClick = (catId) => {
//     setProductGroup(catId);
//     getProductList(0, pageSize, "productName", catId);
//   };

//   const handlePageChange = (event, page) => {
//     getProductList(page - 1, pageSize, "productName", productGroup);
//     setCurrentPage(page);
//   };

//   const getProductDetail = async (productId) => {
//     dispatch(showLoading());
//     try {
//       const result = await ProductService.getProductDetail(productId);
//       setProduct(result);
//       setColors(result.productColors);

//       let filePath =
//         result.productImages.length > 0
//           ? result.productImages[0].filePath
//           : "../assets/images/products/noimage.jpg";
//       setFilePath(filePath);

//       let color = result.productImages[0].colorCode;
//       const filteredImages = result.productImages.filter(
//         (image) => image.imageHead === 0 && image.colorCode === color
//       );
//       const sortedImages = filteredImages.sort((a, b) => a.imageId - b.imageId);
//       setImgDetail(sortedImages);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       dispatch(unLoading());
//     }
//   };

//   useEffect(() => {
//     getProductDetail(productId);
//   }, [productId]);

//   const handleColorSelect = (colorCode) => {
//     setSelectedColor(colorCode);

//     const selectedImage = product.productImages.find(
//       (image) => image.colorCode === colorCode && image.imageHead === 1
//     );

//     const newFilePath = selectedImage
//       ? selectedImage.filePath
//       : "../assets/images/products/noimage.jpg";
//     setFilePath(newFilePath);

//     const filteredImages = product.productImages.filter(
//       (image) => image.colorCode === colorCode && image.imageHead === 0
//     );

//     const sortedImages = filteredImages.sort((a, b) => a.imageId - b.imageId);
//     setImgDetail(sortedImages);
//   };

//   const handleImageClick = (filePath) => {
//     setFilePath(filePath);
//   };

//   return (
//     <Grid container lg={12} sx={{ minHeight: "100vh" }}>
//       <Grid item lg={1} mt={4}></Grid>
//       <Grid item lg={4} mt={4}>
//         <Box sx={{ my: 4, ml: 5, display: "flex", justifyContent: "center" }}>
//           <CardMedia
//             component="img"
//             image={filePath}
//             sx={{
//               objectFit: "scale-down",
//               maxHeight: "320px",
//             }}
//             className="image-media"
//           ></CardMedia>
//         </Box>
//         <Box p={2} display="flex" flexDirection="row" alignItems="center">
//           {imgDetail.map((color) => (
//             <CardActionArea
//               key={color.imageId}
//               onClick={() => handleImageClick(color.filePath)}
//               sx={{
//                 padding: "5px",
//               }}
//             >
//               <CardMedia
//                 component="img"
//                 image={color.filePath}
//                 alt={color.fileName}
//                 sx={{
//                   objectFit: "scale-down",
//                   maxHeight: "100px",
//                   width: "100%",
//                   borderRadius: "20px",
//                   border: "solid 1px #ccc",
//                 }}
//               />
//             </CardActionArea>
//           ))}
//         </Box>
//       </Grid>
//       <Grid item lg={6} mt={4}>
//         <Box p={3}>
//           <Typography sx={{ color: "primary.main", font: "bold 24px NotoSansThai" }}>
//             {product.productName}
//           </Typography>
//           <Typography sx={{ color: "primary.main", font: "500 24px NotoSansThai" }}>
//             {product.productDesc}
//           </Typography>
//           <Typography
//             sx={{ color: "primary.main", font: "bold 16px NotoSansThai", mt: 3 }}
//           >
//             Color
//           </Typography>
//         </Box>
//         <Box p={2} display="flex" flexDirection="row" alignItems="center">
//           {colors.map((color) => (
//             <Box key={color.colorCode} textAlign="center" mx={1}>
//               <Button
//                 variant="contained"
//                 onClick={() => handleColorSelect(color.colorCode)}
//                 sx={{
//                   width: 60,
//                   height: 60,
//                   backgroundColor: color.hexColorCode,
//                   color: "#fff",
//                   "&:hover": {
//                     backgroundColor: color.hexColorCode,
//                   },
//                   flexGrow: 3,
//                   boxShadow: "none",
//                   borderRadius: "10px",
//                   border: "1px solid #A1A1A1;",
//                 }}
//               />
//               <Typography
//                 sx={{ mt: 1, color: "#003F51", font: "bold 14px NotoSansThai" }}
//               >
//                 {color.colorCode}
//               </Typography>
//             </Box>
//           ))}
//         </Box>
//         <Box p={3} sx={{ borderBottom: "1px solid #68939F" }}>
//           <Typography sx={{ color: "#003F51", font: "600 16px NotoSansThai" }}>
//             {selectedColor === "" ? "CODE COLOR" : selectedColor}
//           </Typography>
//         </Box>
//         <Typography
//           sx={{ color: "#003F51", font: "bold 20px NotoSansThai", p: 3 }}
//         >
//           Order
//         </Typography>
//         {selectedColor === "" && (
//           <Box mt={7} align="center">
//             <Typography
//               sx={{ color: "#003F51", font: "bold 38px NotoSansThai" }}
//             >
//               Select Color
//             </Typography>
//           </Box>
//         )}
//         {selectedColor !== "" && (
//           <Box p={3}>
//             <OrderSelect productId={productId} />
//           </Box>
//         )}
//       </Grid>
//       <Grid item lg={1} mt={4}></Grid>
//       <Grid item lg={1} mt={4}></Grid>
//       <Grid item lg={10} mt={4}>
//         <Box p={3} sx={{ borderTop: "1px solid #68939F" }}>
//           <Grid container spacing={2}>
//             <Box
//               item
//               lg={12}
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 mb: 5,
//               }}
//             >
//               <Typography
//                 sx={{ color: "#003F51", font: "bold 20px NotoSansThai", marginTop: "20px"  }}
//               >
//                 You may also like
//               </Typography>
//               <Pagination
//                 count={pages}
//                 page={currentPage}
//                 color="primary"
//                 onChange={handlePageChange}
//               />
//             </Box>
//             <Grid
//               container
//               spacing={2}
//               alignItems="stretch"
//               mt={5}
//               justify="space-between"
//             >
//               {products.length > 0 ? (
//                 products.map((res) => {
//                   let filePath =
//                     res.productImages.length > 0
//                       ? res.productImages[0].filePath
//                       : "./assets/images/products/noimage.jpg";
//                   let minPrice = `${res.currencyCode}${res.minPrice}`;
//                   let maxPrice =
//                     res.minPrice === res.maxPrice
//                       ? ""
//                       : ` - ${res.currencyCode}${res.maxPrice}`;
//                   let priceText = minPrice + maxPrice;
//                   let pathLocation = `product/${res.productId}`;
//                   return (
//                     <Grid
//                       item
//                       style={{ display: "flex", flexDirection: "column" }}
//                       xs={12}
//                       sm={12}
//                       md={6}
//                       lg={3}
//                       p={2}
//                       key={res.productId}
//                     >
//                       <Card className="card-component">
//                         <CardActionArea
//                           href={pathLocation}
//                           target="_self"
//                           sx={{
//                             backgroundColor: "#F1F1F1",
//                             height: "100%",
//                           }}
//                         >
//                           <CardMedia
//                             component="img"
//                             image={filePath}
//                             sx={{
//                               objectFit: "scale-down",
//                               maxHeight: "220px",
//                               background: "white",
//                             }}
//                             className="image-media"
//                           ></CardMedia>
//                           <div
//                             style={{
//                               position: "relative",
//                               color: "white",
//                               marginTop: "-58px",
//                               left: "50%",
//                               transform: "translateX(-50%)",
//                               height: "69px",
//                               background:
//                                 "transparent linear-gradient(180deg, #57575700 0%, #003F51 100%) 0% 0% no-repeat padding-box",
//                               borderRadius: "0px 0px 15px 15px",
//                             }}
//                           ></div>

//                           <CardContent lg={12} sx={{ minHeight: "100px" }}>
//                             <Box
//                               sx={{
//                                 display: "flex",
//                                 justifyContent: "space-between",
//                               }}
//                             >
//                               <Typography
//                                 gutterBottom
//                                 variant="h6"
//                                 component="div"
//                                 sx={{ color: "primary.main" }}
//                               >
//                                 {res.productName}
//                               </Typography>
//                               <Chip
//                                 label={priceText}
//                                 size="small"
//                                 sx={{
//                                   alignItems: "right",
//                                   marginTop: "-50px",
//                                   color: "white",
//                                   marginRight: "-5px",
//                                   zIndex: 1,
//                                   font: "normal normal 400 18px / 28px Noto Sans Thai, Prompt",
//                                 }}
//                                 className="chip-price"
//                               />
//                             </Box>

//                             <Typography
//                               variant="body2"
//                               color="primary.main"
//                             >
//                               {res.productDesc}
//                             </Typography>
//                           </CardContent>
//                           <CardContent
//                             lg={12}
//                             sx={{
//                               display: "flex",
//                               justifyContent: "flex-end",
//                               flexGrow: "1",
//                               backgroundColor: "#F1F1F1",
//                               borderRadius: "20px",
//                             }}
//                           >
//                             <Button
//                               variant="contained"
//                               sx={{
//                                 paddingLeft: "1rem",
//                                 fontWeight: "400",
//                                 width: "120px",
//                                 lineHeight: "16px",
//                                 boxShadow: "none",
//                               }}
//                             >
//                               Shop
//                             </Button>
//                           </CardContent>
//                         </CardActionArea>
//                       </Card>
//                     </Grid>
//                   );
//                 })
//               ) : (
//                 <Typography variant="subtitle" color="primary.main">
//                   No Data
//                 </Typography>
//               )}
//             </Grid>
//             <Grid item lg={12} display="flex" sx={{ float: "right" }} mt={5} mb={5}>
//               <Pagination
//                 count={pages}
//                 page={currentPage}
//                 color="primary"
//                 onChange={handlePageChange}
//               />
//             </Grid>
//           </Grid>
//         </Box>
//       </Grid>
//       <Grid item lg={1} mt={4}></Grid>
//     </Grid>
//   );
// };

// export default ProductDetail;





// แบบดั้งเดิม
// import {
//   Box,
//   Grid,
//   Typography,
//   CardMedia,
//   Button,
//   CardActionArea,
// } from "@mui/material";
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import ProductService from "../../services/ProductService";
// import { unLoading, showLoading } from "../../redux/action/loadingAction";
// import { useDispatch } from "react-redux";
// import imgTest from "../../assets/images/product/WB7951.jpg";
// import OrderSelect from "../../components/OrderSelect/OrderSelect.jsx";
// const ProductDetail = () => {
//   const { productId } = useParams();
//   const [product, setProduct] = useState([]);
//   const [colors, setColors] = useState([]);
//   const [selectedColor, setSelectedColor] = useState("");
//   const [filePath, setFilePath] = useState("");
//   const [imgDetail, setImgDetail] = useState([]);
//   const dispatch = useDispatch();

//   const getProductDetail = async (productId) => {
//     dispatch(showLoading());
//     await ProductService.getProductDetail(productId)
//       .then((result) => {
//         console.log(result.productImages);
//         setProduct(result);
//         setColors(result.productColors);
//         dispatch(unLoading());

//         let filePath =
//           result.productImages.length > 0
//             ? result.productImages[0].filePath
//             : "../assets/images/products/noimage.jpg";
//         console.log(filePath);
//         setFilePath(filePath);
//         let color = result.productImages[0].colorCode;
//         const filteredImages = result.productImages.filter(
//           (image) => image.imageHead === 0 && image.colorCode === color
//         );
//         const sortedImages = filteredImages.sort(
//           (a, b) => a.imageId - b.imageId
//         );
//         setImgDetail(sortedImages);
//       })
//       .catch((err) => {
//         dispatch(unLoading());
//         console.log(err);
//       });
//   };
//   useEffect(() => {
//     getProductDetail(productId);
//   }, []);

//   const handleColorSelect = (colorCode) => {
//     console.log("Selected color:", colorCode);
//     setSelectedColor(colorCode);

//     const selectedImage = product.productImages.find(
//       (image) => image.colorCode === colorCode && image.imageHead === 1
//     );

//     const newFilePath = selectedImage
//       ? selectedImage.filePath
//       : "../assets/images/products/noimage.jpg";
//     setFilePath(newFilePath);

//     const filteredImages = product.productImages.filter(
//       (image) => image.colorCode === colorCode && image.imageHead === 0
//     );

//     const sortedImages = filteredImages.sort((a, b) => a.imageId - b.imageId);
//     setImgDetail(sortedImages);
//   };

//   // const colors = [
//   //   { code: "BE", name: "BE" },
//   //   { code: "NN", name: "NN" },
//   //   { code: "BL", name: "BL" },
//   // ];

//   const handleImageClick = (filePath) => {
//     setFilePath(filePath);
//   };

//   return (
//     <Grid container lg={12} sx={{ minHeight: "100vh" }}>
//       <Grid item lg={1} mt={4}></Grid>
//       <Grid item lg={4} mt={4}>
//         <Box sx={{ my: 4, ml: 5, display: "flex", justifyContent: "center" }}>
//           <CardMedia
//             component="img"
//             image={filePath}
//             sx={{
//               objectFit: "scale-down",
//               maxHeight: "320px",
//             }}
//             className="image-media"
//           ></CardMedia>
//         </Box>
//         <Box p={2} display="flex" flexDirection="row" alignItems="center">
//           {imgDetail.map((color) => (
//             <CardActionArea
//               key={color.imageId}
//               onClick={() => handleImageClick(color.filePath)}
//               sx={{
//                 padding:"5px"
//               }}
//             >
//               <CardMedia
//                 component="img"
//                 image={color.filePath}
//                 alt={color.fileName}
//                 sx={{
//                   objectFit: "scale-down",
//                   maxHeight: "100px",
//                   width: "100%",
//                   borderRadius:"20px",
//                   border :"solid 1px #ccc"
//                 }}
//               />
//             </CardActionArea>
//           ))}
//         </Box>
//       </Grid>
//       <Grid item lg={6} mt={4}>
//         <Box p={3}>
//           <Typography sx={{ color: "primary.main", font: "bold 24px NotoSansThai" }}>
//             {product.productName}
//           </Typography>
//           <Typography sx={{ color: "primary.main", font: "500 24px NotoSansThai" }}>
//             {product.productDesc}
//           </Typography>
//           <Typography
//             sx={{ color: "primary.main", font: "bold 16px NotoSansThai", mt: 3 }}
//           >
//             Color
//           </Typography>
//         </Box>
//         <Box p={2} display="flex" flexDirection="row" alignItems="center">
//           {colors.map((color) => (
//             <Box key={color.colorCode} textAlign="center" mx={1}>
//               <Button
//                 variant="contained"
//                 onClick={() => handleColorSelect(color.colorCode)}
//                 sx={{
//                   width: 60,
//                   height: 60,
//                   backgroundColor: color.hexColorCode,
//                   color: "#fff",
//                   "&:hover": {
//                     backgroundColor: color.hexColorCode,
//                   },
//                   flexGrow: 3,
//                   boxShadow: "none",
//                   borderRadius: "10px",
//                   border: "1px solid #A1A1A1;",
//                 }}
//               />
//               <Typography
//                 sx={{ mt: 1, color: "#003F51", font: "bold 14px NotoSansThai" }}
//               >
//                 {color.colorCode}
//               </Typography>
//             </Box>
//           ))}
//         </Box>
//         <Box p={3} sx={{ borderBottom: "1px solid #68939F" }}>
//           <Typography sx={{ color: "#003F51", font: "600 16px NotoSansThai" }}>
//             {selectedColor == "" ? "CODE COLOR" : selectedColor}
//           </Typography>
//         </Box>
//         <Typography
//           sx={{ color: "#003F51", font: "bold 20px NotoSansThai", p: 3 }}
//         >
//           Order
//         </Typography>
//         {selectedColor == "" && (
//           <Box mt={7} align="center">
//             <Typography
//               sx={{ color: "#003F51", font: "bold 38px NotoSansThai" }}
//             >
//               Select Color
//             </Typography>
//           </Box>
//         )}
//         {selectedColor != "" && (
//           <Box p={3}>
//             <OrderSelect productId={productId} />
//           </Box>
//         )}
//       </Grid>
//       <Grid item lg={1} mt={4}></Grid>
//       <Grid item lg={1} mt={4}></Grid>
//       <Grid item lg={10} mt={4}>
//         <Box p={3} sx={{ borderTop: "1px solid #68939F" }}>
//           <Typography sx={{ color: "#003F51", font: "bold 20px NotoSansThai", marginTop: "20px" }}>
//             You may also like
//           </Typography>
//         </Box>
//       </Grid>
//       <Grid item lg={1} mt={4}></Grid>
//     </Grid>
//   );
// };

// export default ProductDetail;
