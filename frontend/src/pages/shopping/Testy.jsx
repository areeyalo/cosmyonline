//สำรอง ProductDetail ก่อนที่จะเพิ่ม card เป็น 4 card แต่เพิ่ม slice ไปด้วย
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

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState({});
  const [products, setProducts] = useState([]);
  const [colors, setColors] = useState([]);
  const [selectedColor, setSelectedColor] = useState("");
  const [filePath, setFilePath] = useState("");
  const [imgDetail, setImgDetail] = useState([]);

  const dispatch = useDispatch();

  const [productGroup, setProductGroup] = useState(); //เก็บค่า productGroup
  const [pages, setPages] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    //get product detail
    getProductDetail(productId);
  }, [productId], []);

  useEffect(() => {
    getProductList(0, pageSize, "productName", productGroup);
  }, [pageSize, productGroup]); //หาตามหน้า ตามประเภท

  const getProductDetail = async (productId) => {
    dispatch(showLoading());
    await ProductService.getProductDetail(productId)
      .then((result) => {
        setProduct(result);
        console.log(result); //แสดง result ออกมาดู
        setProductGroup(result.productTypeId); //เอา productTypeId ที่อยู่ใน result มาเซ็ทค่าใน setProductGroup --> productGroup มีประเภทตาม productId นั้น ๆ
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
                  border: "1px solid #A1A1A1;",
                }}
              />
              <Typography sx={{ mt: 1, color: "#003F51", font: "bold 14px NotoSansThai" }}>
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
        <Typography sx={{ color: "#003F51", font: "bold 20px NotoSansThai", p: 3 }}>
          Order
        </Typography>
        {!selectedColor && (
          <Box mt={7} align="center">
            <Typography sx={{ color: "#003F51", font: "bold 38px NotoSansThai" }}>
              Select Color
            </Typography>
          </Box>
        )}
        <Box p={3}>
          <OrderSelect productId={productId} selectedColor={selectedColor} />
        </Box>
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
              mt={1} //ปรับระยะห่างระหว่าง card กับข้อความ you may also like
              justify="space-between"
            >
              {products.length > 0 ? (
                products.slice(0, 4).map((res) => { // slice to limit to 4 products
                //products.map((res) => {
                  let filePath =
                    res.productImages.length > 0
                      ? res.productImages[0].filePath
                      : "../assets/images/products/noimage.jpg";                               //แก้ไขตรงนี้ที่ทำให้ card noimage เหมือนหน้าแรก โดยการเพิ่มจุด 1 จุดนำหน้า slash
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

// อันนี้ ProductDetail ที่เพิ่ม card เป็น 4 card แม้ว่า product จะไม่ถึง 4 product 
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

// import { showLoading, unLoading } from "../../redux/action/loadingAction.js";
// import { useDispatch } from "react-redux";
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

//   const [productGroup, setProductGroup] = useState(); //เก็บค่า productGroup

//   const [pages, setPages] = useState(1);

//   const [pageSize, setPageSize] = useState(20);
//   const [currentPage, setCurrentPage] = useState(1);



//   useEffect(() => {
//     //get product detail
//     getProductDetail(productId);

//   }, [productId], []);

//   useEffect(() => {
//     getProductList(0, pageSize, "productName", productGroup);
//   }, [pageSize, productGroup]); //หาตามหน้า ตามประเภท


//   const getProductDetail = async (productId) => {
//     dispatch(showLoading());
//     await ProductService.getProductDetail(productId)
//       .then((result) => {
//         setProduct(result);
//         console.log(result); //แสดง result ออกมาดู
//         setProductGroup(result.productTypeId) //เอา productTypeId ที่อยู่ใน result มาเซ็ทค่าใน setProductGroup --> productGroup มีประเภทตาม productId นั้น ๆ
//         setColors(result.productColors);
//         dispatch(unLoading());

//         let filePath =
//           result.productImages.length > 0
//             ? result.productImages[0].filePath
//             : "../assets/images/products/noimage.jpg";

//         setFilePath(filePath);
//         let color = result.productImages[0].colorCode
//         const filteredImages = result.productImages.filter(image => image.imageHead === 0 && image.colorCode === color);
//         const sortedImages = filteredImages.sort((a, b) => a.imageId - b.imageId);
//         setImgDetail(sortedImages);
//       })
//       .catch((err) => {
//         dispatch(unLoading());
//         console.log(err);
//       });
//   };

//   const getProductList = async (pageNo, pageSize, sortBy, productGroup) => {
//     dispatch(showLoading());
//     try {
//       const result = await ProductService.getProductList(
//         pageNo,
//         pageSize,
//         sortBy,
//         productGroup
//       );
//       setProducts(result.productList);
//       setPages(result.totalPage);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       dispatch(unLoading());
//     }
//   };

//   const getProductColors = async (productId) => {
//     dispatch(showLoading());
//     await ProductService.getProductColors(productId)
//       .then((result) => {
//         setColors(result);
//         dispatch(unLoading());
//       })
//       .catch((err) => {
//         dispatch(unLoading());
//         console.log(err);
//       });
//   };

//   useEffect(() => {

//     getProductColors(productId);
//   }, []);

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
//                   width: 50,
//                   height: 50,
//                   backgroundColor: color.hexColorCode,
//                   color: '#fff',
//                   '&:hover': {
//                     backgroundColor: color.hexColorCode,
//                   },
//                   flexGrow: 3,
//                   boxShadow: "none",
//                   borderRadius: "10px",
//                   border: "1px solid #A1A1A1;",
//                 }}
//               />
//               <Typography sx={{ mt: 1, color: '#003F51', font: 'bold 14px NotoSansThai' }}>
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
//         <Typography sx={{ color: '#003F51', font: 'bold 20px NotoSansThai', p: 3 }}>Order</Typography>
//         {!selectedColor && (
//           <Box mt={7} align="center">
//             <Typography
//               sx={{ color: "#003F51", font: "bold 38px NotoSansThai" }}
//             >
//               Select Color
//             </Typography>
//           </Box>
//         )}
//         {/* {selectedColor && ( */}
//         <Box p={3}>
//           <OrderSelect
//             productId={productId}
//             selectedColor={selectedColor}
//           />
//         </Box>
//         {/* )} */}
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
//                 sx={{ color: "#003F51", font: "bold 20px NotoSansThai", marginTop: "50px" }}
//               >
//                 You may also like
//               </Typography>

//             </Box>
//             <Grid
//               container
//               spacing={2}
//               alignItems="stretch"
//               mt={1}                      //ปรับระยะห่างระหว่าง card กับข้อความ you may also like
//               justify="space-between"
//             >
//               {products.length > 0 ? (
//                 [...Array(4)].map((_, index) => {
//                   const res = products[index] || {
//                     productImages: [{ filePath: "../assets/images/products/noimage.jpg" }],
//                     productName: "No Data",
//                     productDesc: "No Description",
//                     currencyCode: "฿",
//                     minPrice: "xxx",
//                     maxPrice: "xxxx",
//                     productId: "no-data"
//                   };
//                   let filePath =
//                     res.productImages.length > 0
//                       ? res.productImages[0].filePath
//                       : "../assets/images/products/noimage.jpg";       //เพิ่มจุดมา 1 จุดหน้า slash เพื่อให้card noimage ขนาดเท่าcard ที่มีรูป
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
//                       <Box sx={{ marginBottom: "70px" }}></Box>
//                     </Grid>
//                   );
//                 })
//               ) : (
//                 [...Array(4)].map((_, index) => (
//                   <Grid
//                     item
//                     style={{ display: "flex", flexDirection: "column" }}
//                     xs={12}
//                     sm={12}
//                     md={6}
//                     lg={3}
//                     p={2}
//                     key={index}
//                   >
//                     <Card className="card-component">
//                       <CardActionArea
//                         href="#"
//                         target="_self"
//                         sx={{
//                           backgroundColor: "#F1F1F1",
//                           height: "100%",
//                         }}
//                       >
//                         <CardMedia
//                           component="img"
//                           image="../assets/images/products/noimage.jpg"
//                           sx={{
//                             objectFit: "scale-down",
//                             maxHeight: "220px",
//                             background: "white",
//                           }}
//                           className="image-media"
//                         ></CardMedia>
//                         <div
//                           style={{
//                             position: "relative",
//                             color: "white",
//                             marginTop: "-58px",
//                             left: "50%",
//                             transform: "translateX(-50%)",
//                             height: "69px",
//                             background:
//                               "transparent linear-gradient(180deg, #57575700 0%, #003F51 100%) 0% 0% no-repeat padding-box",
//                             borderRadius: "0px 0px 15px 15px",
//                           }}
//                         ></div>

//                         <CardContent lg={12} sx={{ minHeight: "100px" }}>
//                           <Box
//                             sx={{
//                               display: "flex",
//                               justifyContent: "space-between",
//                             }}
//                           >
//                             <Typography
//                               gutterBottom
//                               variant="h6"
//                               component="div"
//                               sx={{ color: "primary.main" }}
//                             >
//                               No Data
//                             </Typography>
//                             <Chip
//                               label=""
//                               size="small"
//                               sx={{
//                                 alignItems: "right",
//                                 marginTop: "-50px",
//                                 color: "white",
//                                 marginRight: "-5px",
//                                 zIndex: 1,
//                                 font: "normal normal 400 18px / 28px Noto Sans Thai, Prompt",
//                               }}
//                               className="chip-price"
//                             />
//                           </Box>

//                           <Typography variant="body2" color="primary.main">
//                             No Description
//                           </Typography>
//                         </CardContent>
                        
//                         <CardContent
//                           lg={12}
//                           sx={{
//                             display: "flex",
//                             justifyContent: "flex-end",
//                             flexGrow: "1",
//                             backgroundColor: "#F1F1F1",
//                             borderRadius: "20px",
//                           }}
//                         >
//                           <Button
//                             variant="contained"
//                             sx={{
//                               paddingLeft: "1rem",
//                               fontWeight: "400",
//                               width: "120px",
//                               lineHeight: "16px",
//                               boxShadow: "none",
//                             }}
//                           >
//                             Shop
//                           </Button>
//                         </CardContent>
//                       </CardActionArea>
//                     </Card>
//                     <Box sx={{ marginBottom: "70px" }}></Box>
//                   </Grid>
//                 ))
//               )}


//             </Grid>

//           </Grid>
//         </Box>
//       </Grid>
//       <Grid item lg={1} mt={4}></Grid>
//     </Grid>
//   );
// };

// export default ProductDetail;

