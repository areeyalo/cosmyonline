import React, { useState, useEffect } from "react";
import {
  Grid,
  Typography,
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Alert,
  Button,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ProfileService from "../../services/ProfileService";
import { useDispatch } from "react-redux";
import { showLoading, unLoading } from "../../redux/action/loadingAction";
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    fontWeight: "600",
    backgroundColor: '#68939F',
    color: theme.palette.common.white,
    fontSize: "14px",
    borderBottom: 'none',
    padding: "10px"
  },
  [`&.${tableCellClasses.body}`]: {
    font: "600 14px NotoSansThai",
    color: '#003F51',
    borderBottom: 'none',
    padding: "3px"
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {},
  "& td, & th": {
    borderBottom: "none",
  },
  "&:last-child td, &:last-child th": {
    borderBottom: "none",
  },
}));

const OrderComplete = (props) => {
  const [order, setOrder] = useState(props.order);

  const dispatch = useDispatch();
  const [customerId, setCustomerId] = useState("");
  const [companyData, setCompanyData] = useState([]);

  useEffect(() => {
    setCustomerId(localStorage.getItem("id"));
  });
  console.log(customerId)
  useEffect(() => {
    if (customerId) {
      getProfileByCustomerId(customerId);
    }
  }, [customerId]);

  useEffect(() => {
    setOrder(props.order);
  }, [props.order]);

  let orderTotalAmount = 0;

  let orderTotalQty = 0;

  const formatPhoneNumber = (phoneNumber) => {
    const cleaned = ("" + phoneNumber).replace(/\D/g, "");
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return match[1] + "-" + match[2] + "-" + match[3];
    }
    return phoneNumber;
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

  if (!order) {
    return (
      <Grid
        container
        direction="row"
        alignItems="center"
        justifyContent="center"
        sx={{ height: "100vh" }}
      >
        <Alert severity="warning">Order Not Found.</Alert>
      </Grid>
    );
  }

  return (
    <Grid
      container
      direction="row"
      alignItems="center"
      justifyContent="center"
      sx={{ height: "100hv" }}
    >
      <Grid item xs={12} md={10} lg={10} xl={10} sx={{ flexWrap: "nowrap" }}>
        <Typography
          variant="h3"
          container
          alignItems="center"
          justifyContent="center"
          sx={{
            color: "#254151",
            font: "bold 26px NotoSansThai",
            display: "flex",
            marginTop: "50px",
          }}
        >
          <CheckCircleIcon
            sx={{ color: "#32943F", fontSize: "70px", marginRight: "15px" }}
          />
          {order.message}
        </Typography>

        <Grid p={2} >
          <Grid
            xs={12}
            md={12}
            lg={12}
            xl={12}
            sx={{
              backgroundColor: "#F1F1F1",
              borderRadius: "15px 15px 15px 15px",
              marginBottom: "70px",
            }}
          >
            <Grid p={5}>
              <Grid item xs={12} md={12} lg={6} xl={6} >
                <Box>
                  <Typography sx={{ color: '#254151', font: 'bold 24px NotoSansThai' }}>Order No : {order.orderNo}</Typography>
                </Box>
                <Box mt={2}>
                  <Typography fontSize={16} color="primary.main" fontWeight={600}>{companyData.companyName} ({companyData.companyDesc})</Typography>
                  <Typography fontSize={16} color="primary.main" fontWeight={600} mt={1}> {order.custName} {order.custSurname}</Typography>
                  {order.shipAddress.shipNo != null && (
                    <>
                      <Typography fontSize={14} color="primary.main" mt={3}>{order.shipAddress.shipAddress} {order.shipAddress.shipDistrict}</Typography>
                      <Typography fontSize={14} color="primary.main" mt={1}>{order.shipAddress.shipProvince} {order.shipAddress.shipPostcode}</Typography>
                      <Typography fontSize={14} color="primary.main" fontWeight={600} mt={2}>{formatPhoneNumber(order.shipAddress.shipPhone)}</Typography>
                    </>
                  )}
                  {order.shipAddress.shipNo == null && (
                    <>
                      <Box >
                        <Typography fontSize={16} fontWeight={600} mt={3} color="primary.main" component="h2">
                          - Not specified -
                        </Typography>
                      </Box>
                    </>
                  )}
                </Box>

              </Grid>
              <TableContainer item xs={8} md={8} lg={8} xl={8} >
                <Table cellSpacing="0" cellPadding="0" sx={{ mt: 3 }}>
                  <TableHead>
                    <TableRow sx={{ border: 0 }}>
                      <StyledTableCell sx={{ fontWeight: "600" }} align="left">Style</StyledTableCell>
                      <StyledTableCell sx={{ fontWeight: "600" }} align="right">Qty</StyledTableCell>
                      <StyledTableCell sx={{ fontWeight: "600" }} align="right">Amount (฿)</StyledTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {order.products && order.products.length > 0 ? (
                      order.products.map((product, productIdx) => {
                        let productTotalQty = 0;
                        let productTotalAmount = 0;

                        product.productDetails.forEach((detail) => {
                          detail.items.forEach((item) => {
                            productTotalQty += item.reqQty;
                            // productTotalAmount += (item.price*1.07) * item.reqQty;
                            productTotalAmount += item.priceIncVat * item.reqQty;
                          });
                        });
                        orderTotalQty += productTotalQty;
                        orderTotalAmount += productTotalAmount;

                        return product.productDetails.map((details, detailsIdx) => (
                          <StyledTableRow key={`${productIdx}-${detailsIdx}`} sx={{ borderBottom: 'none' }}>
                            {detailsIdx === product.productDetails.length - 1 && (
                              <>
                                <StyledTableCell align="left">
                                  {product.productName}
                                </StyledTableCell>
                                <StyledTableCell align="right">
                                  {productTotalQty}
                                </StyledTableCell>
                                <StyledTableCell align="right">
                                  {Math.round(productTotalAmount).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}
                                </StyledTableCell>
                              </>
                            )}
                          </StyledTableRow>
                        ));
                      })
                    ) : (
                      <Alert key="warning" variant="warning" className="text-center">
                        Order Not Found.
                      </Alert>
                    )}
                  </TableBody>
                </Table>
                <Grid container sx={{ borderTop: '2px solid #68939F', borderBottom: '2px solid #68939F', mt: 2 }}>
                  <Grid item lg={6}>
                    <Box sx={{ justifyContent: 'flex-start', mt: 2 }}>
                      <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai' }} align='left'>
                        Total Qty
                      </Typography>
                      <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai', mt: 1 }} align='left'>
                        Total Amount
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item lg={6}>
                    <Box sx={{ justifyContent: 'flex-end', mt: 2 }}>
                      <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai' }} align='right'>
                        {order?.products
                          ? order.products
                            .reduce((totalQty, product) => totalQty + product.productDetails.reduce((subTotalQty, detail) =>
                              subTotalQty + detail.items.reduce((itemQtyTotal, item) => itemQtyTotal + item.reqQty, 0)
                              , 0)
                              , 0)
                          : '0'}
                      </Typography>
                      <Typography sx={{ color: '#003F51', font: 'bold 16px NotoSansThai', mt: 1 }} align='right'>
                          {order?.products
                            ? Math.round(
                              order.products.reduce((total, product) => total + product.productDetails.reduce((subTotal, detail) =>
                                // subTotal + detail.items.reduce((itemTotal, item) => itemTotal + ((item.price*1.07) * item.reqQty), 0)
                              subTotal + detail.items.reduce((itemTotal, item) => itemTotal + (item.priceIncVat * item.reqQty), 0)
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
            <Grid item xs={12} md={12} lg={12} xl={12}>
              <Box
                p={2}
                align="center"
                alignItems="center"
                justifyContent="center"
              >
                <Button
                  variant="contained"
                  color="primary"
                  sx={{
                    font: "normal normal bold 18px NotoSansThai",
                    width: "400px",
                    height: "40px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "50px",
                  }}
                  href="/main"
                >
                  New Order
                </Button>
              </Box>
            </Grid>
          </Grid>

        </Grid>

      </Grid>
    </Grid>
  );
};

export default OrderComplete;
