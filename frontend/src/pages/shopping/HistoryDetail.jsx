import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
    Box,
    Grid,
    Typography,
    Button,
    TableContainer,
    Table,
    TableHead,
    TableRow,
    TableBody,
    Card,
    CardMedia,
    Alert
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import OrderService from "../../services/OrderService";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
import ProfileService from "../../services/ProfileService";
import AlertService from "../../services/AlertService";
import OrderHistoryService from "../../services/OrderHistoryService";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        fontWeight: "bold",
        backgroundColor: '#68939F',
        color: theme.palette.common.white,
        fontFamily: "NotoSansThai",
        fontSize: "14px",
        borderBottom: 'none',
        padding: "10px"
    },
    [`&.${tableCellClasses.body}`]: {
        font: "bold 14px NotoSansThai",
        color: '#003F51',
        borderBottom: 'none',
        padding: "4px"
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
    },
    '& td, & th': {
        borderBottom: 'none',
    },
    '&:last-child td, &:last-child th': {
        borderBottom: 'none',
    },
}));

const StyledTableCell2 = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        fontWeight: "500",
        backgroundColor: '#68939F',
        color: theme.palette.common.white,
        fontFamily: "NotoSansThai",
        fontSize: "14px",
        borderBottom: 'none',
        padding: 5,
        minWidth: 5,
    },
    [`&.${tableCellClasses.body}`]: {
        font: "bold 14px NotoSansThai",
        color: '#003F51',
        borderBottom: '3px solid #68939F',
        padding: 5,
        minWidth: 5,
    },
}));


const HistoryDetail = () => {
    const { orderId } = useParams();
    const [carts, setCarts] = useState('');
    const [stepId, setStepId] = useState('');
    const [customerId, setCustomerId] = useState("");
    const [custId, setCustId] = useState("");
    const [companyData, setCompanyData] = useState([]);
    const [addressData, setAddressData] = useState("");
    const dispatch = useDispatch();

    const [stepIdGroupMap, setStepIdGroupMap] = useState({});
    const [stepIdToGroupMap, setStepIdToGroupMap] = useState({});

    useEffect(() => {
        setCustomerId(localStorage.getItem("id"));
    });

    useEffect(() => {
        if (customerId) {
            getOrderByOrderNo(orderId);
            getProfileByCustomerId(customerId);
            getOrderShippingAddressByOrderNo(orderId);
        }
    }, [customerId, orderId]);

    const getOrderByOrderNo = async (orderId) => {
        dispatch(showLoading());
        await OrderService.getOrderByOrderNo(
            orderId
        ).then((res) => {
            setCarts(res.data);
            setStepId(res.data.stepId)
            setCustId(res.data.customerId)
        }).catch((err) => {
            setCarts([]);
            console.log(err);
        });
        dispatch(unLoading());
    };

    const getProfileByCustomerId = async (customerId) => {
        dispatch(showLoading());
        await ProfileService.getProfileByCustomerId(
            customerId
        ).then((res) => {
            if (res.data.parentCompany != null) {
                setCompanyData(res.data.parentCompany)
            } else {
                setCompanyData(res.data.company)
            }
        }).catch((err) => {
            setCompanyData([]);
            console.log(err);
        });
        dispatch(unLoading());
    };

    const getOrderShippingAddressByOrderNo = async (orderId) => {
        dispatch(showLoading());
        await OrderService.getOrderShippingAddressByOrderNo(
            orderId
        ).then((res) => {
            setAddressData(res.data);
            console.log(res.data)
        }).catch((err) => {
            setAddressData([]);
            console.log(err);
        });
        dispatch(unLoading());
    };

    useEffect(() => {
            const fetchStepIdGroups = async () => {
              try {
                const data = await OrderHistoryService.getStepIdGroup();
        
                const statusColors = {
                    10: "#A4A4A4",
                    20: "#E6B100",
                    22: "#E6B100",
                    24: "#E6B100",
                    30: "#E6B100",
                    50: "success.main",
                    99: "error.main",
                  };
            
                  const map = data.reduce((acc, item) => {
                    acc[item.stepId_group] = {
                      name: item.stepId_group_name,
                      color: statusColors[item.stepId_group] || "#68939F"
                    };
                    return acc;
                  }, {});
            
                  setStepIdGroupMap(map);
                  console.log("Mapped Step Group Data:", map);

                   // stepId to group map
                const stepToGroupMap = data.reduce((acc, item) => {
                    acc[item.stepId] = item.stepId_group; // ต้องแน่ใจว่า backend ส่ง stepId มาด้วย
                    return acc;
                }, {});
                setStepIdToGroupMap(stepToGroupMap);
               
              } catch (error) {
                console.error("Failed to fetch step ID groups", error);
              }
            };
        
            fetchStepIdGroups();
          }, []);



    const flagDelete = async (orderNo) => {
        try {
            const result = await Swal.fire({

            icon: "warning",
            title: "Do you want to cancel order?", 
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "OK",
            });

            if (result.isConfirmed) {
                dispatch(showLoading());
                const response = await OrderService.flagDelete(orderNo, customerId);
                dispatch(unLoading());
                
                if (response.status === 200) {
                    AlertService.showMessageSuccessAndRedirect("Order has been canceled.", "/history");
                } else {
                    Swal.fire("Error", "Failed to cancel the order. Please try again.", "error");
                }

            dispatch(unLoading());
            }
        } catch (error) {
            AlertService.showMessageErrorAndRedirect(error, "/history");
            console.error(`Error flagging order ${orderNo} for deletion:`, error);
            dispatch(unLoading());
        }
    };

    const formatPhoneNumber = (phoneNumber) => {
        const cleaned = ('' + phoneNumber).replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return match[1] + '-' + match[2] + '-' + match[3];
        }
        return phoneNumber;
    }

    return (
        <Grid container lg={12} sx={{ minHeight: "100vh" }}>
            <Grid item lg={8}>
                <Box p={3} sx={{ '& .MuiTextField-root': { mt: 4 }, }}>
                    <Grid item lg={12}>
                        <TableContainer component={Card} sx={{ height: 'calc(100vh)', overflowY: 'auto', position: "relative" }}>
                            <Table stickyHeader aria-label="sticky table" sx={{ width: '100%', tableLayout: 'fixed' }}>
                                <TableHead>
                                    <TableRow>
                                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>#</StyledTableCell>
                                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Style</StyledTableCell>
                                        <StyledTableCell sx={{ width: '15%', textAlign: 'center' }}>Color</StyledTableCell>
                                        <StyledTableCell sx={{ width: '20%', textAlign: 'center' }}>Size</StyledTableCell>
                                        <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>Price(฿)</StyledTableCell>
                                        <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>QTY</StyledTableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {carts && carts.products && carts.products.map((product, productsIndex) => {

                                        let productTotalQty = 0;
                                        let productTotalAmount = 0;

                                        product.productDetails.forEach((detail) => {
                                            detail.items.forEach((item) => {
                                                productTotalQty += item.reqQty;
                                                productTotalAmount += item.price * item.reqQty;   //price มาจาก getPriceIncVat ใน findOrderInCarts
                                            });
                                        });

                                        return (
                                            <React.Fragment key={`${productsIndex}`}>
                                                {product.productDetails.map((detail, detailIndex) => (
                                                    <React.Fragment key={`${productsIndex}-${detailIndex}`}>
                                                        {detail.items.map((item, itemIndex) => (
                                                            <TableRow key={`${productsIndex}-${detailIndex}-${itemIndex}`} sx={{ borderBottom: 'none' }}>
                                                                {itemIndex === 0 && (
                                                                    <StyledTableCell rowSpan={detail.items.length} sx={{ width: '15%', textAlign: 'center' }}>
                                                                        <CardMedia
                                                                            sx={{ width: 60, height: 60, margin: 'auto' }}
                                                                            component="img"
                                                                            image={detail.filePath && detail.filePath.trim() !== "" ? detail.filePath : "../../../assets/images/products/noimage.jpg"}
                                                                        />
                                                                    </StyledTableCell>
                                                                )}
                                                                {itemIndex === 0 && (
                                                                    <>
                                                                        <StyledTableCell rowSpan={detail.items.length} sx={{ width: '15%', textAlign: 'center' }}>
                                                                            {product.productName}
                                                                        </StyledTableCell>
                                                                        <StyledTableCell rowSpan={detail.items.length} sx={{ width: '15%', textAlign: 'center' }}>
                                                                            {detail.color}
                                                                        </StyledTableCell>
                                                                    </>
                                                                )}
                                                                <StyledTableCell sx={{ width: '20%', textAlign: 'center' }}>{item.cup}{item.size}({item.cupSap}{item.sizeSap})</StyledTableCell>
                                                                <StyledTableCell sx={{ width: '10%', textAlign: 'center' }}>{Math.round(item.price).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</StyledTableCell>
                                                                <StyledTableCell sx={{ width: '10%', textAlign: 'right' }}>{item.reqQty}</StyledTableCell>
                                                            </TableRow>
                                                        ))}
                                                          <StyledTableCell2 colSpan={6} />
                                                        {detailIndex === product.productDetails.length - 1 && (
                                                            <>                                                              
                                                                <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderTop: '3px solid #68939F' }}>
                                                                    <StyledTableCell colSpan={3} />
                                                                    <StyledTableCell>
                                                                        <Typography align='right' sx={{ color: '#254151', font: 'bold 14px NotoSansThai' }}>QTY</Typography>
                                                                    </StyledTableCell>
                                                                    <StyledTableCell colSpan={1} />
                                                                    <StyledTableCell align='right'>{productTotalQty}</StyledTableCell>
                                                                </StyledTableRow>
                                                                <StyledTableRow sx={{ backgroundColor: '#f0f0f0', borderBottom: '3px solid #68939F' }}>
                                                                    <StyledTableCell colSpan={3} />
                                                                    <StyledTableCell>
                                                                        <Typography align='right' sx={{ color: '#254151', font: 'bold 14px NotoSansThai' }}>Amount</Typography>
                                                                    </StyledTableCell>
                                                                    <StyledTableCell colSpan={1} />
                                                                    <StyledTableCell align='right'>฿ {Math.round(productTotalAmount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}</StyledTableCell>
                                                                </StyledTableRow>
                                                            </>
                                                        )}
                                                    </React.Fragment>
                                                ))}
                                            </React.Fragment>
                                        );
                                    })
                                    }
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                </Box>
            </Grid>
            <Grid item lg={4} sx={{ borderLeft: '3px solid #68939F' }}>
                <Grid container spacing={2} p={2} alignItems="center">
                    <Grid item lg={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Box>
                            <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Order No : {orderId}</Typography>
                        </Box>
                        {carts.stepId && (
                            

                            <Box
                                sx={{
                                    borderRadius: 1,
                                    bgcolor:  stepIdGroupMap[stepIdToGroupMap[carts.stepId]]?.color || "#68939F",
                                    color: 'secondary.contrastText',
                                    px: 2,
                                    py: 1,
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    width: 'auto',
                                    borderRadius: 50,
                                }}
                            >
                                {stepIdGroupMap[stepIdToGroupMap[carts.stepId]]?.name || "Unknown"}
                            </Box>
                        )}
                    </Grid>
                    <Box p={2}>
                        <Typography fontSize={16} color="primary.main" fontWeight={600}>{companyData.companyName} ({companyData.companyDesc})</Typography>
                        <Typography fontSize={16} color="primary.main" fontWeight={600} mt={1}>{carts.custName} {carts.custSurname}</Typography>
                        {addressData.shipNo != null && (
                            <>
                                <Typography fontSize={14} color="primary.main" mt={2}>{addressData.shipAddress} {addressData.shipDistrict}</Typography>
                                <Typography fontSize={14} color="primary.main" mt={1}>{addressData.shipProvince} {addressData.shipPostcode}</Typography>
                                <Typography fontSize={14} color="primary.main" fontWeight={600} mt={2}>{formatPhoneNumber(addressData.shipPhone)}</Typography>
                            </>
                        )}
                        {addressData.shipNo == null && (
                            <>
                                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                                    <Typography fontSize={16} fontWeight={600} mt={3} color="primary.main" component="h2">
                                         - Not specified - 
                                    </Typography>
                                </Box>
                            </>
                        )}
                    </Box>
                </Grid>
                <Grid p={2} item xs={12} md={12} lg={12} xl={12} mt={-4}>
                         <TableContainer component={Card} sx={{ height: 'calc(50vh)', overflowY: 'auto', position: "relative" }}>
                            <Table stickyHeader aria-label="sticky table" sx={{ width: '100%', tableLayout: 'fixed' }}>
                                      <TableHead>
                                          <TableRow sx={{ border: 0 }}>
                                              <StyledTableCell sx={{ fontWeight: "600" }} align="left">Style</StyledTableCell>
                                              <StyledTableCell sx={{ fontWeight: "600" }} align="right">Qty</StyledTableCell>
                                              <StyledTableCell sx={{ fontWeight: "600" }} align="right">Amount (฿)</StyledTableCell>
                                          </TableRow>
                                      </TableHead>
                                      <TableBody>
                                          {carts?.products && carts.products.length > 0 ? (
                                              carts.products.map((product, productIdx) => {
                                                  let productTotalQty = 0;
                                                  let productTotalAmount = 0;
                  
                                                  product.productDetails.forEach((detail) => {
                                                      detail.items.forEach((item) => {
                                                          productTotalQty += item.reqQty;
                                                          productTotalAmount += item.price * item.reqQty;
                                                      });
                                                  });
                  
                                                  return product.productDetails.map((details, detailsIdx) => (
                                                      <StyledTableRow key={`${productIdx}-${detailsIdx}`} sx={{ borderBottom: 'none' }}>
                                                          {detailsIdx === product.productDetails.length - 1 && (
                                                              <>
                                                                  <StyledTableCell align="left">{product.productName}</StyledTableCell>
                                                                  <StyledTableCell align="right">{productTotalQty}</StyledTableCell>
                                                                  <StyledTableCell align="right">
                                                                      {Math.round(productTotalAmount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                                                                  </StyledTableCell>
                                                              </>
                                                          )}
                                                      </StyledTableRow>
                                                  ));
                                              })
                                          ) : (
                                              <Alert key="warning" variant="warning" className="text-center">Order Not Found.</Alert>
                                          )}
                                      </TableBody>
                                  </Table>
                                   {/* Add total quantity and total amount section */}
                                  <Grid p={1} container sx={{ borderTop: '2px solid #68939F', borderBottom: '2px solid #68939F', mt: 2 }}>
                                      <Grid item lg={6}>
                                          <Box sx={{ justifyContent: 'flex-start' }}>
                                              <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai' }} align='left'>
                                                  Total Qty
                                              </Typography>
                                              <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai', mt: 1 }} align='left'>
                                                  Total Amount
                                              </Typography>
                                          </Box>
                                      </Grid>
                                      <Grid item lg={6}>
                                          <Box sx={{ justifyContent: 'flex-end' }}>
                                              <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai' }} align='right'>
                                                  {/* Display total quantity */}
                                                  {carts?.products
                                                      ? carts.products
                                                          .reduce((totalQty, product) => totalQty + product.productDetails.reduce((subTotalQty, detail) =>
                                                              subTotalQty + detail.items.reduce((itemQtyTotal, item) => itemQtyTotal + item.reqQty, 0)
                                                              , 0)
                                                              , 0)?.toLocaleString()
                                                      : '0'}
                                              </Typography>
                                              <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai', mt: 1 }} align='right'>
                                                  {/* Display total amount */}
                                                  {carts?.products
                                                      ? Math.round(
                                                      carts.products
                                                          .reduce((total, product) => total + product.productDetails.reduce((subTotal, detail) =>
                                                              subTotal + detail.items.reduce((itemTotal, item) => itemTotal + (item.price * item.reqQty), 0)
                                                              , 0)
                                                              , 0)
                                                                ).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')
                                                      : '0.00'}
                                              </Typography>
                                          </Box>
                                      </Grid>
                                  </Grid>
                              </TableContainer>
                </Grid>
                {stepId == '10' && custId == customerId &&(
                    <Box align="center" sx={{ mt: 4 }}>
                        <Button variant="contained"
                            color="error"
                            sx={{
                                font: 'bold 18px NotoSansThai',
                                width: '450px',
                                height: '40px',
                            }}
                            onClick={() => {
                                flagDelete(orderId);
                            }}
                        >Cancel
                        </Button>
                    </Box>
                )}
                <Box align="center" sx={{ mt: 1 }}>
                    <Button variant="contained"
                        color="primary"
                        sx={{
                            font: 'bold 18px NotoSansThai',
                            width: '450px',
                            height: '40px',
                        }}
                        href="/history">Back</Button>
                </Box>
            </Grid>
        </Grid>
    )
}

export default HistoryDetail;
